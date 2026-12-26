interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeClasses: Record<NonNullable<BrandLogoProps['size']>, string> = {
  sm: 'text-xl',
  md: 'text-2xl',
  lg: 'text-3xl',
}

/**
 * Text-based CampusHub wordmark logo (no graduation cap icon, per Design_System.txt).
 */
export function BrandLogo({ size = 'md', className = '' }: BrandLogoProps) {
  return (
    <span
      className={`inline-flex items-baseline font-extrabold tracking-tight select-none ${sizeClasses[size]} ${className}`}
    >
      <span className="text-brand-purple dark:text-violet-400">Campus</span>
      <span className="text-brand-blue dark:text-blue-400">Hub</span>
    </span>
  )
}
