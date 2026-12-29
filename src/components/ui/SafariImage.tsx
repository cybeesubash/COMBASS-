import { useState } from 'react';
import { Compass } from 'lucide-react';
import { LQIP_MAP } from '../../data/lqip';

export type AspectPreset = '16/9' | '4/3' | '3/4' | '1/1' | '16/10' | '4/5' | 'auto';

interface SafariImageProps {
  src: string;
  alt: string;
  aspect?: AspectPreset;
  fit?: 'cover' | 'contain';
  className?: string;
  imgClassName?: string;
  eager?: boolean;
  fetchPriority?: 'high' | 'low' | 'auto';
  objectPosition?: string;
}

const ASPECT_CLASSES: Record<AspectPreset, string> = {
  '16/9': 'aspect-[16/9]',
  '16/10': 'aspect-[16/10]',
  '4/5': 'aspect-[4/5]',
  '4/3': 'aspect-[4/3]',
  '3/4': 'aspect-[3/4]',
  '1/1': 'aspect-square',
  auto: '',
};

/**
 * Reusable photography frame with locked aspect ratios (zero CLS),
 * explicit fit mode ('cover' or 'contain' for uncropped brand posters),
 * inline blurred LQIP fade-in placeholder, lazy loading below the fold,
 * and a branded fallback matching the Combass Holidays royal-blue/black palette.
 */
export function SafariImage({
  src,
  alt,
  aspect = '4/3',
  fit = 'cover',
  className = '',
  imgClassName = '',
  eager = false,
  fetchPriority = 'auto',
  objectPosition = 'object-center',
}: SafariImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const placeholder = LQIP_MAP[src];
  const isContain = fit === 'contain';
  const fitClass = isContain ? 'object-contain' : 'object-cover';
  const sizeClass = aspect === 'auto' ? 'w-full h-auto' : 'h-full w-full';

  return (
    <div
      className={`relative overflow-hidden ${isContain ? 'bg-white' : 'bg-[#0F1D44]/15'} ${ASPECT_CLASSES[aspect]} ${className}`}
    >
      {placeholder && !failed && !isContain && (
        <img
          src={placeholder}
          alt=""
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover blur-xl transition-opacity duration-700 ${
            loaded ? 'opacity-0' : 'opacity-100'
          }`}
        />
      )}

      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding={eager ? 'sync' : 'async'}
          fetchPriority={fetchPriority}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`relative ${sizeClass} ${fitClass} ${objectPosition} transition-[opacity,transform] duration-700 ease-out ${
            loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.02]'
          } ${imgClassName}`}
        />
      ) : (
        <div
          className="flex h-full min-h-[200px] w-full flex-col items-center justify-center gap-2 bg-[#050814] p-6 text-center text-[#93C5FD]"
          role="img"
          aria-label={alt}
        >
          <Compass className="h-6 w-6 text-[#2563EB]" aria-hidden="true" />
          <p className="font-mono-meta text-[0.65rem] tracking-[0.2em] uppercase">
            Combass Holidays Archive
          </p>
        </div>
      )}
    </div>
  );
}
