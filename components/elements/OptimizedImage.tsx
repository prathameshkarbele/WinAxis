import Image from 'next/image';
import { useState, useEffect } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  quality?: number;
  style?: React.CSSProperties;
  fill?: boolean;
  sizes?: string;
  onClick?: () => void;
}

const OptimizedImage = ({
  src,
  alt,
  width,
  height,
  className,
  priority = false,
  quality = 75,
  style,
  fill = false,
  sizes = '100vw',
  onClick,
}: OptimizedImageProps) => {
  const [imgSrc, setImgSrc] = useState(src);
  const [isOptimized, setIsOptimized] = useState(true);

  useEffect(() => {
    // Update image source when prop changes
    setImgSrc(src);
  }, [src]);

  // Check if the image path is in the optimized directory
  const isOptimizedPath = imgSrc.includes('/imgs-optimized/');

  // Convert path to use optimized images if available
  const optimizedSrc = isOptimizedPath 
    ? imgSrc 
    : imgSrc.replace('/assets/imgs/', '/assets/imgs-optimized/');

  const handleError = () => {
    // If optimized image fails, fall back to original
    if (isOptimized) {
      setIsOptimized(false);
      setImgSrc(src);
    }
  };

  return (
    <Image
      src={isOptimized ? optimizedSrc : imgSrc}
      alt={alt}
      width={fill ? undefined : width || 0}
      height={fill ? undefined : height || 0}
      className={className}
      priority={priority}
      quality={quality}
      style={style}
      fill={fill}
      sizes={sizes}
      onError={handleError}
      onClick={onClick}
    />
  );
};

export default OptimizedImage; 