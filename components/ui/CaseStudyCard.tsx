import Link from 'next/link'

interface Metric {
  label: string
  value: string
}

interface CaseStudyCardProps {
  id?: string
  industry: string
  title: string
  challenge: string
  metrics?: Metric[]
  className?: string
}

export default function CaseStudyCard({
  id,
  industry,
  title,
  challenge,
  metrics,
  className = '',
}: CaseStudyCardProps) {
  return (
    <div
      className={`group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 ${className}`}
    >
      <div className="p-8">
        <div className="inline-block px-3 py-1 bg-gold-accent-50 text-gold-accent-600 text-sm font-semibold rounded-full mb-4">
          {industry}
        </div>
        <h3 className="text-2xl font-serif font-bold text-blue-primary-950 mb-4 group-hover:text-gold-accent-600 transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 mb-6 leading-relaxed line-clamp-3">
          {challenge}
        </p>
        
        {metrics && metrics.length > 0 && (
          <div className="grid grid-cols-2 gap-4 mb-6 pt-6 border-t border-gray-200">
            {metrics.slice(0, 2).map((metric, index) => (
              <div key={index}>
                <div className="text-2xl font-bold text-gold-accent-600">
                  {metric.value}
                </div>
                <div className="text-sm text-gray-600">{metric.label}</div>
              </div>
            ))}
          </div>
        )}
        
        {id ? (
          <Link
            href={`/case-studies/${id}`}
            className="inline-flex items-center text-gold-accent-600 hover:text-gold-accent-700 font-semibold text-sm group-hover:translate-x-1 transition-transform"
          >
            Read Case Study
            <svg
              className="w-5 h-5 ml-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        ) : (
          <div className="inline-flex items-center text-gold-accent-600 font-semibold text-sm">
            View Details
            <svg
              className="w-5 h-5 ml-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </div>
        )}
      </div>
    </div>
  )
}

