"use client";

import { useState, useEffect } from "react";
import Image, { ImageProps } from "next/image";
import { ImageOff, Loader2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface ImageWithFallbackProps extends ImageProps {
  fallbackSrc?: string;
  displaySkeleton?: boolean;
}

export function ImageWithFallback({
  src,
  alt,
  fallbackSrc = "https://placehold.co/600x800/f1f5f9/475569?text=No+Image",
  className,
  displaySkeleton = true,
  ...props
}: ImageWithFallbackProps) {
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  const [imgSrc, setImgSrc] = useState(src);

  useEffect(() => {
    setImgSrc(src);
    setError(false);
    setLoading(true);
  }, [src]);

  const handleError = () => {
    setError(true);
    setLoading(false);
  };

  const handleLoad = () => {
    setLoading(false);
  };

  // Determine wrapper classes based on fill prop
  const wrapperClasses = props.fill
    ? "absolute inset-0 w-full h-full"
    : "relative";

  const { priority } = props;

  return (
    <div className={`${wrapperClasses} overflow-hidden bg-slate-100`}>
      {loading && displaySkeleton && (
        <Skeleton className="absolute inset-0 w-full h-full z-10" />
      )}
      
      {error ? (
        <div className="flex items-center justify-center w-full h-full bg-slate-100 text-slate-400">
           <img 
              src={fallbackSrc} 
              alt={alt} 
              className="w-full h-full object-cover opacity-80"
           />
        </div>
      ) : (
        <Image
          src={imgSrc}
          alt={alt}
          className={`transition-opacity duration-300 ${loading ? 'opacity-0' : 'opacity-100'} ${className}`}
          onLoad={handleLoad}
          onError={handleError}
          priority={priority}
          loading={priority ? undefined : "lazy"}
          {...props}
        />
      )}
    </div>
  );
}
