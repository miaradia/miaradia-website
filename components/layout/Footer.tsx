import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import FooterLocaleSwitcher from '@/components/layout/FooterLocaleSwitcher';

export default async function Footer() {
  const t = await getTranslations('Footer');
  const tNav = await getTranslations('Navbar');
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { href: '#home', key: 'home' as const },
    { href: '#about', key: 'about' as const },
    { href: '#activities', key: 'activities' as const },
    { href: '#projects', key: 'projects' as const },
    { href: '#members', key: 'team' as const },
    { href: '#contact', key: 'contact' as const },
  ];

  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-gray-900 to-black text-white">
      <div className="absolute inset-0 opacity-30" aria-hidden="true">
        <div className="absolute right-20 top-20 h-40 w-40 rounded-full bg-gradient-to-br from-brand-green/20 to-transparent blur-3xl" />
        <div className="absolute bottom-20 left-20 h-32 w-32 rounded-full bg-gradient-to-tr from-emerald-300/10 to-transparent blur-2xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="mb-6 flex items-center gap-3">
              <Image
                src="/logo-miaradia.png"
                alt={tNav('logo_alt')}
                width={52}
                height={52}
                className="rounded-xl ring-2 ring-white/10"
              />
              <div>
                <h3 className="text-2xl font-bold text-white">{tNav('org_name')}</h3>
                <p className="text-sm text-gray-400">{tNav('subtitle')}</p>
              </div>
            </div>

            <p className="mb-8 max-w-lg leading-relaxed text-gray-300">{t('description')}</p>

            <div className="mb-2 overflow-hidden rounded-2xl border border-brand-green/30 bg-gradient-to-br from-brand-green/20 to-emerald-600/10 p-6 backdrop-blur-sm">
              <div className="mb-3 flex items-center gap-2">
                <div className="h-2 w-2 animate-pulse rounded-full bg-brand-green" aria-hidden="true" />
                <p className="text-sm font-semibold text-brand-green">{t('grant_title')}</p>
              </div>
              <p className="text-sm leading-relaxed text-gray-300">{t('grant_description')}</p>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-gray-400">
                <span>{t('grant_status')}</span>
                <span aria-hidden="true">•</span>
                <span>{t('grant_zone')}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-bold uppercase tracking-wider text-brand-green">
              {t('quick_links')}
            </h4>
            <ul className="space-y-4">
              {quickLinks.map(({ href, key }) => (
                <li key={key}>
                  <a
                    href={href}
                    className="group flex items-center gap-2 text-gray-400 transition-all duration-300 hover:translate-x-1 hover:text-brand-green"
                  >
                    <span className="h-1 w-1 rounded-full bg-gray-600 transition-colors group-hover:bg-brand-green" aria-hidden="true" />
                    {tNav(key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-bold uppercase tracking-wider text-brand-green">
              {t('contact_info')}
            </h4>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-5 w-5 items-center justify-center rounded bg-gray-800">
                  <svg className="h-3 w-3 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                </div>
                <div className="text-sm text-gray-400">
                  <p className="font-medium text-gray-300">{t('address_title')}</p>
                  <p>{t('location')}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-5 w-5 items-center justify-center rounded bg-gray-800">
                  <svg className="h-3 w-3 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="text-sm">
                  <p className="font-medium text-gray-300">{t('email_title')}</p>
                  <a href={`mailto:${t('email')}`} className="text-gray-400 transition hover:text-brand-green">
                    {t('email')}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="mt-1 flex h-5 w-5 items-center justify-center rounded bg-gray-800">
                  <svg className="h-3 w-3 text-brand-green" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div className="text-sm">
                  <p className="font-medium text-gray-300">{t('phone_title')}</p>
                  <p className="text-gray-400">{t('phone')}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-lg border border-gray-800 bg-gray-900/50 p-4">
              <p className="text-xs text-gray-500">
                <span className="font-medium text-gray-400">{t('founded')}</span>
              </p>
              <p className="mt-1 text-xs text-gray-400">{t('registration_info')}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-t border-gray-800 bg-black/30">
        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="text-center md:text-left">
              <p className="text-sm text-gray-400">{t('copyright', { year: currentYear })}</p>
              <p className="mt-1 text-xs text-gray-500">{t('all_rights_reserved')}</p>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500">{t('language')}:</span>
              <FooterLocaleSwitcher />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
