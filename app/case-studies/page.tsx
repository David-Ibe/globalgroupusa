import type { Metadata } from 'next'
import SectionHeader from '@/components/ui/SectionHeader'
import CaseStudyCard from '@/components/ui/CaseStudyCard'

export const metadata: Metadata = {
  title: 'Case Studies',
  description:
    'Explore real-world examples of how Global Group USA has helped clients achieve transformative results through expert consulting services.',
}

const caseStudies = [
  {
    id: '1',
    industry: 'Infrastructure',
    title: 'Infrastructure Authority Turnaround',
    challenge:
      'A regional infrastructure authority faced operational inefficiencies, budget overruns, and declining performance metrics. Leadership sought comprehensive organizational transformation.',
    metrics: [
      { label: 'Efficiency Increase', value: '20%' },
      { label: 'Cost Reduction', value: '$12M' },
    ],
  },
  {
    id: '2',
    industry: 'Financial Services',
    title: 'Cross-Border Risk Audit & Mitigation',
    challenge:
      'A multinational financial institution required comprehensive risk assessment and mitigation strategies for cross-border operations amid evolving regulatory requirements.',
    metrics: [
      { label: 'Risk Reduction', value: '35%' },
      { label: 'Compliance Score', value: '98%' },
    ],
  },
  {
    id: '3',
    industry: 'Energy',
    title: '$500M Renewable Energy Investment Models',
    challenge:
      'An investment consortium needed sophisticated financial models and feasibility analysis for a large-scale renewable energy portfolio across multiple markets.',
    metrics: [
      { label: 'Portfolio Value', value: '$500M' },
      { label: 'ROI Improvement', value: '18%' },
    ],
  },
  {
    id: '4',
    industry: 'Government',
    title: 'Government Digital Transformation',
    challenge:
      'A government agency sought to modernize trade facilitation processes, implement digital systems, and improve stakeholder engagement for international commerce.',
    metrics: [
      { label: 'Processing Time', value: '-45%' },
      { label: 'User Satisfaction', value: '92%' },
    ],
  },
]

export default function CaseStudiesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-gradient text-white py-20 lg:py-32">
        <div className="section-container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6">
              Case Studies
            </h1>
            <p className="text-lg md:text-xl text-blue-100 leading-relaxed">
              Real-world examples of how we&apos;ve helped organizations achieve transformative results
            </p>
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="section-container">
          <SectionHeader
            title="Proven Impact"
            subtitle="Measurable results across industries and geographies"
          />
          <div className="grid md:grid-cols-2 gap-8">
            {caseStudies.map((caseStudy) => (
              <CaseStudyCard
                key={caseStudy.id}
                id={caseStudy.id}
                industry={caseStudy.industry}
                title={caseStudy.title}
                challenge={caseStudy.challenge}
                metrics={caseStudy.metrics}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats Section */}
      <section className="py-20 lg:py-32 bg-gradient-blue text-white">
        <div className="section-container">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-12">
              Our Impact by the Numbers
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-gold-accent-400 mb-2">
                  30+
                </div>
                <div className="text-blue-100">Years of Excellence</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-gold-accent-400 mb-2">
                  500+
                </div>
                <div className="text-blue-100">Projects Delivered</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-gold-accent-400 mb-2">
                  50+
                </div>
                <div className="text-blue-100">Countries Served</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-gold-accent-400 mb-2">
                  95%
                </div>
                <div className="text-blue-100">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonial Section */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="section-container">
          <div className="max-w-4xl mx-auto">
            <div className="bg-blue-primary-50 p-8 md:p-12 rounded-2xl border-l-8 border-gold-accent-600">
              <svg
                className="w-12 h-12 text-gold-accent-600 mb-6"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-6 font-serif italic">
                &quot;Global Group USA transformed our approach to strategic planning. Their expertise 
                and dedication helped us achieve results we never thought possible. A true partner 
                in every sense of the word.&quot;
              </p>
              <div className="flex items-center space-x-4">
                <div>
                  <div className="font-bold text-gray-900">Sarah Chen</div>
                  <div className="text-gray-600">CFO, Regional Infrastructure Authority</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

