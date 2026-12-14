'use client';

import Image from 'next/image';
import { useState } from 'react';

type MemberAvatarProps = {
  name: string;
  photo?: string;
};

export default function MemberAvatar({ name, photo }: MemberAvatarProps) {
  const [failed, setFailed] = useState(false);

  if (!photo || failed) {
    return (
      <div
        className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-brand-green to-brand-green-dark text-lg font-bold text-white"
        aria-hidden="true"
      >
        {name.charAt(0)}
      </div>
    );
  }

  return (
    <Image
      src={photo}
      alt={name}
      width={56}
      height={56}
      className="mb-4 h-14 w-14 rounded-full object-cover ring-2 ring-brand-green/10"
      onError={() => setFailed(true)}
    />
  );
}
