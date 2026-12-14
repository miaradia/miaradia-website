'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';

export default function FooterLocaleSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const switchLocale = (newLocale: 'fr' | 'en') => {
    const hash = typeof window === 'undefined' ? '' : window.location.hash;
    router.replace(`${pathname}${hash}`, { locale: newLocale });
  };

  return (
    <div className="flex gap-1" role="group" aria-label="Langue / Language">
      {(['fr', 'en'] as const).map((lang) => (
        <button
          key={lang}
          type="button"
          onClick={() => switchLocale(lang)}
          aria-current={locale === lang ? 'true' : undefined}
          className={`rounded px-2 py-1 text-xs font-semibold uppercase transition-colors ${
            locale === lang
              ? 'bg-brand-green/15 text-brand-green'
              : 'text-gray-400 hover:text-brand-green'
          }`}
        >
          {lang}
        </button>
      ))}
    </div>
  );
}
