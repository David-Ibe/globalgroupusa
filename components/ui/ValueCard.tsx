import { ReactNode } from 'react'

interface ValueCardProps {
  icon: ReactNode
  title: string
  description: string
  className?: string
}

export default function ValueCard({
  icon,
  title,
  description,
  className = '',
}: ValueCardProps) {
  return (
    <div
      className={`group text-center p-6 rounded-lg border-2 border-gray-200 hover:border-gold-accent-600 transition-all duration-300 ${className}`}
    >
      <div className="flex items-center justify-center w-14 h-14 mx-auto rounded-full bg-blue-primary-50 text-gold-accent-600 mb-4 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-serif font-bold text-blue-primary-950 mb-3">
        {title}
      </h3>
      <p className="text-gray-600 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  )
}

