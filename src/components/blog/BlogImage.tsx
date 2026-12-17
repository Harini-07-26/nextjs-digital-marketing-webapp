'use client';

import { useState } from 'react';
import Image, { ImageProps } from 'next/image';

interface BlogImageProps extends Omit<ImageProps, 'onLoad'> {
  containerClassName?: string;
}

export default function BlogImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  fill,
  priority,
  sizes,
  ...rest
}: BlogImageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const fallbackSrc = '/blogs/ai_powered_digital_marketing_10_strategies_for_2027.jpg';
  const resolvedSrc = !src || hasError ? fallbackSrc : src;
  const isDataOrExternal =
    typeof resolvedSrc === 'string' &&
    (resolvedSrc.startsWith('data:') || resolvedSrc.startsWith('http://') || resolvedSrc.startsWith('https://'));

  return (
    <div className={`relative overflow-hidden ${containerClassName}`}>
      {/* Skeleton loader overlay */}
      {isLoading && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-secondary/50 animate-pulse">
          <div className="h-6 w-6 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
        </div>
      )}

      <Image
        src={resolvedSrc}
        alt={alt}
        {...(fill ? { fill: true } : {})}
        sizes={sizes}
        priority={priority}
        unoptimized={isDataOrExternal}
        className={`transition-opacity duration-500 ${
          isLoading ? 'opacity-0 scale-98' : 'opacity-100 scale-100'
        } ${className}`}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setHasError(true);
          setIsLoading(false);
        }}
        {...rest}
      />
    </div>
  );
}
