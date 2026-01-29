import React, { Suspense } from 'react';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  title?: string;
}

const LazyImage: React.FC<LazyImageProps> = ({ src, alt, className, title }) => {
  return (
    <Suspense fallback={<div className="w-full h-full bg-gray-100 animate-pulse rounded-lg"></div>}>
      <img 
        src={src} 
        alt={alt} 
        className={className} 
        title={title}
        loading="lazy" 
        decoding="async" 
      />
    </Suspense>
  );
};

export default LazyImage;