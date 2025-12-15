import type { Metadata } from 'next'
import SectionHeader from '@/components/ui/SectionHeader'
import ValueCard from '@/components/ui/ValueCard'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Global Group USA, a leading management and financial engineering consulting firm with 30+ years of expertise serving clients worldwide.',
}

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20 lg:py-32">
        <div className="section-container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
              Who We Are
            </h1>
            <p className="text-lg md:text-xl text-blue-100 leading-relaxed">
              A trusted partner in management and financial engineering consulting for over three decades
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-gray-700 leading-relaxed mb-6">
                <span className="text-gold-accent-600 font-bold">Global Group USA</span> is a leading 
                management and financial engineering consulting firm with a track record that extends 
                across industries and regions. Our collective expertise harnesses rigorous quantitative 
                analysis, innovative strategy, and deep sectoral knowledge to deliver actionable solutions 
                tailored to each client&apos;s unique context.
              </p>

              <div className="grid md:grid-cols-2 gap-8 my-12">
                <div className="bg-blue-primary-50 p-8 rounded-xl">
                  <h3 className="text-2xl font-serif font-bold text-blue-primary-950 mb-4">
                    Our Heritage
                  </h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start">
                      <svg className="w-6 h-6 text-gold-accent-600 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>30+ years at the forefront of consulting</span>
                    </li>
                    <li className="flex items-start">
                      <svg className="w-6 h-6 text-gold-accent-600 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Serving enterprises, governments, and NGOs worldwide</span>
                    </li>
                    <li className="flex items-start">
                      <svg className="w-6 h-6 text-gold-accent-600 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Track record across multiple industries and regions</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gold-accent-50 p-8 rounded-xl">
                  <h3 className="text-2xl font-serif font-bold text-blue-primary-950 mb-4">
                    Our Team
                  </h3>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-start">
                      <svg className="w-6 h-6 text-gold-accent-600 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Professionals from finance, economics, engineering, and analytics</span>
                    </li>
                    <li className="flex items-start">
                      <svg className="w-6 h-6 text-gold-accent-600 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Multilingual, international reach and expertise</span>
                    </li>
                    <li className="flex items-start">
                      <svg className="w-6 h-6 text-gold-accent-600 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>Strong reputation for discretion and results</span>
                    </li>
                  </ul>
                </div>
              </div>

              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                Expert teams include professionals from finance, economics, engineering, analytics, law, 
                and risk management, bringing multilingual capabilities and international reach to every 
                engagement. We maintain a strong reputation for discretion, delivering measurable results 
                that respect the unique context and goals of each client.
              </p>
            </div>

            {/* Mission Statement */}
            <div className="mt-16 p-8 md:p-12 bg-gradient-blue text-white rounded-2xl border-4 border-gold-accent-600 shadow-2xl">
              <div className="flex items-start space-x-4 mb-4">
                <svg className="w-12 h-12 text-gold-accent-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <div>
                  <h3 className="text-2xl md:text-3xl font-serif font-bold text-gold-accent-300 mb-4">
                    Our Mission
                  </h3>
                  <p className="text-lg md:text-xl leading-relaxed">
                    &quot;Empower organizations and communities to achieve measurable, sustainable improvement 
                    through expert guidance, strategic execution, and innovative problem-solving.&quot;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 lg:py-32 bg-gray-50">
        <div className="section-container">
          <SectionHeader
            title="Our Core Values"
            subtitle="The principles that define who we are and how we work"
          />
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            <ValueCard
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              }
              title="Integrity"
              description="We uphold the highest standards of honesty, transparency, and ethical conduct in all our work and relationships."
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
              description="Pioneering new approaches and leveraging cutting-edge tools to solve the most complex challenges."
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
    </>
  )
}

