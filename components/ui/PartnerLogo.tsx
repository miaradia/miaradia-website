'use client';

import Image from 'next/image';
import { useState } from 'react';

type PartnerLogoProps = {
  name: string;
  logo?: string;
};

function getInitials(name: string) {
  return name
    .replace(/\(.*?\)/g, '')
    .split(/[\s/-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase();
}

export default function PartnerLogo({ name, logo }: PartnerLogoProps) {
  const [failed, setFailed] = useState(false);

  if (!logo || failed) {
    return (
      <div
        className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-green/10 text-xl font-bold text-brand-green-dark ring-1 ring-brand-green/20"
        aria-hidden="true"
      >
        {getInitials(name)}
      </div>
    );
  }

  return (
    <Image
      src={logo}
      alt={name}
      width={160}
      height={64}
      className="max-h-16 w-auto object-contain"
      onError={() => setFailed(true)}
    />
  );
}
