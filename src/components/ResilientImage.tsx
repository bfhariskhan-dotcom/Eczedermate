import { useState } from 'react';
import { Leaf } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
  width?: number;
  height?: number;
}

export function ResilientImage({
  src,
  alt,
  title,
  className = '',
  fallbackTitle = 'Eczedermate Herbal Care',
  priority = false,
  width,
  height,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        title={title ?? alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EEF3F0] to-[#DCE5DF] p-6 text-center text-[#0B2C52] ${className}`}
      >
        <Leaf className="mb-2 h-8 w-8 text-[#2F6F1A]" aria-hidden="true" />
        <span className="font-display text-base font-semibold">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      title={title ?? alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      width={width}
      height={height}
    />
  );
}
