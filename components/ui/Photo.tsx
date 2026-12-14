'use client';

import Image, { type ImageProps } from 'next/image';
import { useState } from 'react';

type PhotoProps = Omit<ImageProps, 'onError'> & {
  fallbackLabel?: string;
};

/**
 * Image avec un visuel de secours si le fichier n'existe pas encore.
 * Permet de préparer les emplacements photos avant de recevoir les assets définitifs.
 */
export default function Photo({
  fallbackLabel,
  alt,
  fill,
  width,
  height,
  className,
  ...props
}: PhotoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    const label = fallbackLabel ?? (typeof alt === 'string' ? alt : '');
    const fallbackClassName = [
      'flex items-center justify-center bg-gradient-to-br from-brand-green-dark via-brand-green to-green-950',
      fill ? 'absolute inset-0 h-full w-full' : 'w-full',
      className ?? '',
    ].join(' ');

    const style =
      !fill && typeof width === 'number' && typeof height === 'number'
        ? { aspectRatio: `${width} / ${height}` }
        : undefined;

    return (
      <div role="img" aria-label={label || undefined} className={fallbackClassName} style={style}>
        <span className="px-4 text-center text-xs font-medium uppercase tracking-wider text-white/70">
          {label}
        </span>
      </div>
    );
  }

  return (
    <Image
      {...props}
      alt={alt}
      fill={fill}
      width={width}
      height={height}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
