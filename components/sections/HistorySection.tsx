import { getTranslations } from 'next-intl/server';
import Container from '@/components/ui/Container';
import Photo from '@/components/ui/Photo';
import SectionHeader from '@/components/ui/SectionHeader';

export default async function HistorySection() {
  const t = await getTranslations('History');

  return (
    <section id="about" className="bg-white py-24 lg:py-28">
      <Container>
        <SectionHeader eyebrow={t('eyebrow')} title={t('title')} align="left" />

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-6 text-lg leading-relaxed text-gray-700">
            <p>{t('p1')}</p>
            <p>{t('p2')}</p>
            <p>{t('p3')}</p>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 rounded-3xl bg-brand-green/10" aria-hidden="true" />
            <Photo
              src="/images/history.jpg"
              alt={t('image_alt')}
              width={640}
              height={360}
              className="relative rounded-2xl shadow-xl"
              fallbackLabel={t('image_alt')}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
