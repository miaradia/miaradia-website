import { getTranslations } from "next-intl/server";
import Container from "@/components/ui/Container";
import Photo from "@/components/ui/Photo";
import SectionHeader from "@/components/ui/SectionHeader";
import { cofavActions } from "@/data/cofavAction";

export default async function CofavActionsSection() {
  const t = await getTranslations("Cofav");

  return (
    <section
      id="cofav"
      className="bg-gradient-to-br from-green-950 via-green-900 to-green-800 py-24 text-white"
    >
      <Container>
        <SectionHeader
          eyebrow={t("eyebrow")}
          title={t("title")}
          subtitle={t("subtitle")}
          theme="dark"
        />

        <div className="relative mb-12 aspect-[16/9] overflow-hidden rounded-3xl border border-white/15">
          <Photo
            src="/images/cofav.jpg"
            alt={t("image_alt")}
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
            fallbackLabel={t("image_alt")}
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-green-950/70 via-green-950/10 to-transparent"
            aria-hidden="true"
          />
        </div>

        <div className="mb-16 rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-green-300">
                {cofavActions.length}
              </div>
              <p className="mt-2 text-green-100">
                {t("actions_label")}
              </p>
            </div>

            <div>
              <div className="text-5xl font-bold text-green-300">
                2026
              </div>
              <p className="mt-2 text-green-100">
                {t("grant_active")}
              </p>
            </div>

            <div>
              <div className="text-5xl font-bold text-green-300">
                COFAV
              </div>
              <p className="mt-2 text-green-100">
                {t("grant_location")}
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cofavActions.map((action) => (
            <div
              key={action.id}
              className="rounded-3xl border border-white/10 bg-white/10 p-8 backdrop-blur transition hover:bg-white/15"
            >
              <div className="mb-5 text-5xl" aria-hidden="true">
                {action.icon}
              </div>

              <h3 className="mb-4 text-xl font-bold">
                {t(`actions.${action.id}.title`)}
              </h3>

              <p className="leading-relaxed text-green-100">
                {t(`actions.${action.id}.description`)}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}