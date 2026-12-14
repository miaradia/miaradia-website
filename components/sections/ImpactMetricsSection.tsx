'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import Container from '@/components/ui/Container';
import { organization, projectsMeta, yearsOfExperience } from '@/data';
import { cofavActions } from '@/data/cofavAction';

function AnimatedCounter({ end }: { end: number }) {
  const locale = useLocale();
  const [count, setCount] = useState(end);
  const elementRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    let frame = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;

        const duration = 1400;
        const startTime = performance.now();

        setCount(0);

        const animate = (now: number) => {
          const progress = Math.min((now - startTime) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 4);
          setCount(Math.round(eased * end));

          if (progress < 1) {
            frame = requestAnimationFrame(animate);
          }
        };

        frame = requestAnimationFrame(animate);
      },
      { threshold: 0, rootMargin: '0px 0px 120px 0px' }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [end]);

  return (
    <span ref={elementRef} className="tabular-nums">
      {new Intl.NumberFormat(locale).format(count)}
    </span>
  );
}

export default function ImpactMetricsSection() {
  const t = useTranslations('ImpactMetrics');

  const metrics = [
    {
      value: yearsOfExperience,
      label: t('years_experience'),
      icon: '🌱',
    },
    {
      value: projectsMeta.length,
      label: t('projects_completed'),
      icon: '📋',
    },
    {
      value: organization.regionsCovered,
      label: t('regions_covered'),
      icon: '🗺️',
    },
    {
      value: organization.communesServed,
      label: t('communes_served'),
      icon: '🏘️',
    },
    {
      value: cofavActions.length,
      label: t('cofav_actions'),
      icon: '🛡️',
    },
    {
      value: organization.partnersCount,
      label: t('active_partnerships'),
      icon: '🤝',
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-green-50 via-white to-emerald-50 py-20">
      <div className="absolute inset-0 opacity-30" aria-hidden="true">
        <div className="absolute right-10 top-10 h-32 w-32 rounded-full bg-gradient-to-br from-brand-green/20 to-transparent blur-2xl" />
        <div className="absolute bottom-20 left-10 h-48 w-48 rounded-full bg-gradient-to-tr from-emerald-200/40 to-transparent blur-3xl" />
      </div>

      <Container className="relative">
        <div className="text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-brand-green-dark">
            {t('eyebrow')}
          </p>
          <h2 className="mx-auto max-w-3xl text-3xl font-bold text-gray-900 md:text-4xl lg:text-5xl">
            {t('title')}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600 md:text-xl">
            {t('subtitle')}
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-brand-green/5 to-emerald-100/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <div className="relative">
                <div className="mb-4 text-4xl" aria-hidden="true">
                  {metric.icon}
                </div>

                <div className="mb-2 text-3xl font-bold text-gray-900 lg:text-4xl">
                  <AnimatedCounter end={metric.value} />
                </div>

                <p className="text-sm font-medium text-gray-600 lg:text-base">{metric.label}</p>

                <div className="mt-4 h-1 overflow-hidden rounded-full bg-gray-100" aria-hidden="true">
                  <div className="h-full w-0 rounded-full bg-gradient-to-r from-brand-green to-emerald-500 transition-all duration-2000 ease-out group-hover:w-full" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex flex-col items-center rounded-2xl bg-white p-8 shadow-lg sm:flex-row sm:gap-6">
            <div className="mb-4 sm:mb-0 sm:text-left">
              <h3 className="text-xl font-semibold text-gray-900">{t('cta_title')}</h3>
              <p className="mt-2 text-gray-600">{t('cta_description')}</p>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center rounded-xl bg-brand-green px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-brand-green-dark hover:shadow-xl"
            >
              {t('cta_button')}
              <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
