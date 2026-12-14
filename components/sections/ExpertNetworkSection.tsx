import { getTranslations } from 'next-intl/server';
import Container from '@/components/ui/Container';

export default async function ExpertNetworkSection() {
  const t = await getTranslations('ExpertNetwork');

  const expertiseAreas = [
    {
      id: 'governance',
      name: t('areas.governance.name'),
      description: t('areas.governance.description'),
      icon: '🏛️',
    },
    {
      id: 'conservation',
      name: t('areas.conservation.name'),
      description: t('areas.conservation.description'),
      icon: '🌿',
    },
    {
      id: 'development',
      name: t('areas.development.name'),
      description: t('areas.development.description'),
      icon: '🚀',
    },
    {
      id: 'health',
      name: t('areas.health.name'),
      description: t('areas.health.description'),
      icon: '🏥',
    },
    {
      id: 'research',
      name: t('areas.research.name'),
      description: t('areas.research.description'),
      icon: '🔬',
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-gray-50 py-20">
      <div className="absolute inset-0 opacity-20" aria-hidden="true">
        <div className="absolute right-20 top-20 h-40 w-40 rounded-full bg-gradient-to-br from-brand-green/30 to-transparent blur-3xl" />
        <div className="absolute bottom-20 left-20 h-32 w-32 rounded-full bg-gradient-to-tr from-emerald-300/40 to-transparent blur-2xl" />
      </div>

      <Container className="relative">
        <div className="text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-brand-green-dark">
            {t('eyebrow')}
          </p>
          <h2 className="mx-auto max-w-4xl text-3xl font-bold text-gray-900 md:text-4xl lg:text-5xl">
            {t('title')}
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg text-gray-600 md:text-xl">
            {t('subtitle')}
          </p>
        </div>

        <div className="mt-16">
          <h3 className="mb-8 text-center text-2xl font-semibold text-gray-900">
            {t('areas_title')}
          </h3>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {expertiseAreas.map((area) => (
              <div
                key={area.id}
                className="group relative overflow-hidden rounded-xl bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-brand-green/5 to-emerald-100/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="relative text-center">
                  <div className="mb-4 text-3xl" aria-hidden="true">
                    {area.icon}
                  </div>
                  <h4 className="mb-2 font-semibold text-gray-900">{area.name}</h4>
                  <p className="text-sm text-gray-600">{area.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
