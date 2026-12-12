import { useState } from "react";
import { Factory } from "lucide-react";

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function ResilientImage({ src, alt, fallbackTitle, className = "" }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-200/70 to-slate-100 text-slate-500 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Factory className="w-8 h-8 text-slate-400 mb-3" strokeWidth={1.5} />
        <span className="text-sm font-medium text-slate-700">{fallbackTitle}</span>
        <span className="text-xs text-slate-500 mt-1">BAZIKO PREMIUM</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
