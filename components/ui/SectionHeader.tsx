interface SectionHeaderProps {
  title: string
  subtitle?: string
  alignment?: 'left' | 'center'
  className?: string
}

export default function SectionHeader({
  title,
  subtitle,
  alignment = 'center',
  className = '',
}: SectionHeaderProps) {
  const alignmentClasses = alignment === 'center' ? 'text-center mx-auto' : 'text-left'
  
  return (
    <div className={`mb-12 lg:mb-16 ${alignmentClasses} ${className}`}>
      <div className="inline-flex items-center mb-4">
        <div className="h-1 w-12 bg-gold-accent-600 mr-4" />
        <div className="h-1 w-12 bg-gold-accent-600 ml-4" />
      </div>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-blue-primary-950 mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl">
          {subtitle}
        </p>
      )}
    </div>
  )
}

