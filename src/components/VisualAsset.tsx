import React, { useEffect, useState } from 'react';
import { FlaskConical } from 'lucide-react';
import { VISUAL_KEY_IMAGE_MAP } from '../data/seedContent';

interface VisualAssetProps {
  imageUrl?: string;
  visualKey: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectClass?: string;
  priority?: boolean;
}

export const VisualAsset: React.FC<VisualAssetProps> = ({
  imageUrl,
  visualKey,
  alt,
  className = '',
  imgClassName = '',
  aspectClass = 'aspect-[4/3]',
  priority = false
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const resolvedUrl = (imageUrl && imageUrl.trim()) || VISUAL_KEY_IMAGE_MAP[visualKey] || '';

  useEffect(() => {
    setImgFailed(false);
  }, [resolvedUrl]);

  return (
    <div className={`relative overflow-hidden bg-[#EAF6F8] ${aspectClass} ${className}`}>
      {resolvedUrl && !imgFailed ? (
        <img
          src={resolvedUrl}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
        />
      ) : (
        <div
          className="relative w-full h-full bg-gradient-to-br from-[#062B45] via-[#083B5C] to-[#078F9C] flex flex-col items-center justify-center p-6 text-center text-white"
          role="img"
          aria-label={alt}
        >
          <FlaskConical className="w-10 h-10 text-[#00BFC1] mb-2" aria-hidden="true" />
          <span className="text-xs font-medium tracking-wide text-slate-200">{alt}</span>
        </div>
      )}
    </div>
  );
};
