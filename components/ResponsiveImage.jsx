import React from 'react'
import Image from 'next/image'

/**
 * ResponsiveImage Component
 * A reusable component for displaying images with consistent aspect ratios
 * 
 * @param {string} src - Image source URL
 * @param {string} alt - Alt text for the image
 * @param {string} aspectRatio - Aspect ratio (e.g., '16/9', '4/3', '21/9', '1/1')
 * @param {string} className - Additional CSS classes
 * @param {string} objectFit - Object fit property (default: 'cover')
 * @param {boolean} priority - Image loading priority
 * @param {string} fallback - Fallback content (emoji or element)
 * @param {function} onError - Error handler
 */
const ResponsiveImage = ({
  src,
  alt = '',
  aspectRatio = '16/9',
  className = '',
  objectFit = 'cover',
  priority = false,
  fallback = '📚',
  onError,
  sizes = '100vw',
  quality = 85
}) => {
  const [imageError, setImageError] = React.useState(false)

  const aspectRatioMap = {
    '16/9': 'aspect-[16/9]',
    '4/3': 'aspect-[4/3]',
    '21/9': 'aspect-[21/9]',
    '1/1': 'aspect-square',
    '3/2': 'aspect-[3/2]',
    '2/3': 'aspect-[2/3]'
  }

  const aspectClass = aspectRatioMap[aspectRatio] || aspectRatioMap['16/9']

  const handleError = (e) => {
    setImageError(true)
    if (onError) {
      onError(e)
    }
  }

  return (
    <div className={`relative ${aspectClass} overflow-hidden ${className}`}>
      {!imageError && src ? (
        <Image
          src={src}
          alt={alt}
          fill
          className={`object-${objectFit} transition-transform duration-300`}
          priority={priority}
          sizes={sizes}
          quality={quality}
          onError={handleError}
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center">
          <span className="text-white text-4xl font-bold">{fallback}</span>
        </div>
      )}
    </div>
  )
}

export default ResponsiveImage
