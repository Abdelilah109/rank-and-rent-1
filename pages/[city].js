import Head from "next/head";
import Link from "next/link";
import { useMemo, useState } from "react";
import { fetchCitySlugs, fetchProjectByCitySlug } from "../lib/notion";

function formatWhatsAppE164(number) {
  const cleaned = (number || "").toString().replace(/\D/g, "");
  if (!cleaned) return "";

  // If already includes country code.
  if (cleaned.startsWith("212")) return cleaned;

  // Morocco numbers often start with 0 locally.
  if (cleaned.startsWith("0")) return `212${cleaned.slice(1)}`;

  return cleaned;
}

export async function getStaticPaths() {
  const slugs = await fetchCitySlugs();

  return {
    paths: slugs.map((city) => ({ params: { city } })),
    fallback: "blocking"
  };
}

export async function getStaticProps({ params }) {
  const project = await fetchProjectByCitySlug(params.city);

  if (!project) {
    return { notFound: true, revalidate: 60 };
  }

  return {
    props: {
      project
    },
    revalidate: 60
  };
}

export default function CityLanding({ project }) {
  const [lang, setLang] = useState("fr");

  const whatsappNumber = formatWhatsAppE164(
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "0707458573"
  );

  const waLink = useMemo(() => {
    if (!whatsappNumber) return "#";
    const base = `https://wa.me/${whatsappNumber}`;

    const textFr = "Bonjour, je vous contacte depuis le site pour un devis.";
    const textAr = "السلام عليكم، أريد استفسار بخصوص خدماتكم";
    const text = lang === "ar" ? textAr : textFr;

    return `${base}?text=${encodeURIComponent(text)}`;
  }, [lang, whatsappNumber]);

  return (
    <>
      <Head>
        <title>
          {project.projectName} | {project.targetCity}
        </title>
        <meta
          name="description"
          content={`Landing page pour ${project.projectName} à ${project.targetCity}. Statut: ${project.status || ""}.`}
        />
      </Head>

      <header className="bg-white shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-lg font-semibold text-slate-900">{project.projectName}</p>
            <p className="text-xs text-slate-500">{project.targetCity} • 24/7</p>
          </div>
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-200 px-5 text-sm font-semibold text-slate-700"
          >
            Retour
          </Link>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-white to-slate-100">
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-sky-700">
                Service local • {project.targetCity}
              </p>
              <h1 className="mt-4 text-4xl font-bold leading-tight text-slate-900 md:text-5xl">
                {project.projectName}
              </h1>
              <p className="mt-4 text-lg text-slate-600">
                Intervention rapide, communication claire et prise en charge mobile-first.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={waLink}
                  className="inline-flex min-h-12 items-center justify-center rounded-full px-7 py-3 text-base font-semibold text-white shadow-lg"
                  style={{ backgroundColor: "#25d366" }}
                  target="_blank"
                  rel="noopener"
                >
                  WhatsApp
                </a>
                <div className="text-sm text-slate-500">
                  Statut : <span className="font-semibold text-slate-700">{project.status || "—"}</span>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-600">
                <div>
                  <p className="font-semibold text-slate-800">✔ Réponse rapide</p>
                  <p>Priorité aux demandes urgentes</p>
                </div>
                <div>
                  <p className="font-semibold text-slate-800">✔ Devis clair</p>
                  <p>Transparence avant intervention</p>
                </div>
                <div>
                  <p className="font-semibold text-slate-800">✔ Mobile-first</p>
                  <p>WhatsApp en 1 clic</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-sky-600">Lead WhatsApp</p>
                  <h2 className="mt-2 text-2xl font-bold text-slate-900">Estimation rapide</h2>
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setLang("fr")}
                    className={`min-h-12 rounded-full border px-4 text-sm font-semibold ${
                      lang === "fr"
                        ? "border-sky-600 bg-sky-600 text-white"
                        : "border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    Français
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang("ar")}
                    className={`min-h-12 rounded-full border px-4 text-sm font-semibold ${
                      lang === "ar"
                        ? "border-sky-600 bg-sky-600 text-white"
                        : "border-slate-200 bg-white text-slate-700"
                    }`}
                    dir="rtl"
                  >
                    العربية
                  </button>
                </div>
              </div>

              {lang === "fr" ? (
                <div className="mt-5">
                  <h3 className="text-xl font-bold text-slate-900">Besoin d'un expert à {project.targetCity} ?</h3>
                  <p className="mt-2 text-sm text-slate-600">Estimation gratuite en 5 minutes via WhatsApp.</p>
                  <a
                    href={waLink}
                    className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full px-6 text-sm font-semibold text-white shadow-lg"
                    style={{ backgroundColor: "#25d366" }}
                    target="_blank"
                    rel="noopener"
                  >
                    Discuter sur WhatsApp
                  </a>
                </div>
              ) : (
                <div className="mt-5" dir="rtl">
                  <h3 className="text-xl font-bold text-slate-900">محتاج خبير في {project.targetCity}؟</h3>
                  <p className="mt-2 text-sm text-slate-600">تقدير مجاني في 5 دقائق عبر الواتساب.</p>
                  <a
                    href={waLink}
                    className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full px-6 text-sm font-semibold text-white shadow-lg"
                    style={{ backgroundColor: "#25d366" }}
                    target="_blank"
                    rel="noopener"
                  >
                    تواصل معنا عبر الواتساب
                  </a>
                </div>
              )}

              {project.imageUrl ? (
                <img
                  src={project.imageUrl}
                  alt={project.projectName}
                  className="mt-6 w-full rounded-2xl object-cover"
                  loading="lazy"
                />
              ) : null}
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-6xl px-6 py-12">
            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6">
                <h3 className="text-lg font-semibold text-slate-900">Urgences</h3>
                <p className="mt-2 text-sm text-slate-600">Traitement prioritaire des demandes urgentes.</p>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6">
                <h3 className="text-lg font-semibold text-slate-900">Local</h3>
                <p className="mt-2 text-sm text-slate-600">Service centré sur {project.targetCity}.</p>
              </div>
              <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6">
                <h3 className="text-lg font-semibold text-slate-900">WhatsApp</h3>
                <p className="mt-2 text-sm text-slate-600">Contact direct, simple et rapide.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-slate-900 text-white">
          <div className="mx-auto max-w-6xl px-6 py-12">
            <div className="grid gap-8 md:grid-cols-2 md:items-center">
              <div>
                <h2 className="text-3xl font-bold">Pourquoi choisir cette page ?</h2>
                <p className="mt-4 text-slate-300">
                  Pensée pour le Maroc : mobile-first, messages courts, et CTA WhatsApp visible.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-slate-200">
                  <li>• Réponse rapide sur WhatsApp</li>
                  <li>• Affichage optimisé mobile</li>
                  <li>• Touch targets 48px+</li>
                  <li>• Contenu localisé par ville</li>
                </ul>
              </div>
              <div className="rounded-3xl bg-white/10 p-8">
                <p className="text-sm font-semibold uppercase tracking-wide text-slate-200">Conseil</p>
                <div className="mt-4 text-sm text-slate-100">
                  Dans Notion, stocke tes images produit sur OneDrive et colle l’URL (directe) dans une
                  propriété URL. La page les affiche automatiquement.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto max-w-6xl px-6 py-12">
            <div className="rounded-3xl border border-slate-100 bg-slate-50 p-8">
              <h2 className="text-2xl font-bold text-slate-900">Besoin d'aide maintenant ?</h2>
              <p className="mt-3 text-sm text-slate-600">
                Contactez-nous sur WhatsApp pour une estimation rapide.
              </p>
              <a
                href={waLink}
                className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-semibold text-white shadow"
                style={{ backgroundColor: "#25d366" }}
                target="_blank"
                rel="noopener"
              >
                WhatsApp الآن
              </a>
            </div>
          </div>
        </section>

        <section className="bg-slate-50">
          <div className="mx-auto max-w-6xl px-6 py-12">
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-600">Blog</p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900">Articles récents</h2>
            <p className="mt-3 text-sm text-slate-600">
              Conseils locaux et guides pratiques.
            </p>

            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <a
                href="/blog/plomberie-maarif.html"
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:border-slate-200"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-sky-600">Maârif</p>
                <h3 className="mt-3 text-lg font-semibold text-slate-900">
                  Plomberie à Maârif : urgences et solutions rapides
                </h3>
                <p className="mt-3 text-sm text-slate-600">
                  Les bons réflexes en cas d'urgence.
                </p>
              </a>
              <a
                href="/blog/depannage-anfa.html"
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:border-slate-200"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-sky-600">Anfa</p>
                <h3 className="mt-3 text-lg font-semibold text-slate-900">
                  Dépannage plomberie Anfa : intervention rapide
                </h3>
                <p className="mt-3 text-sm text-slate-600">
                  Signes d’alerte et actions immédiates.
                </p>
              </a>
              <a
                href="/blog/chauffe-eau-casablanca.html"
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:border-slate-200"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-sky-600">Chauffe-eau</p>
                <h3 className="mt-3 text-lg font-semibold text-slate-900">
                  Chauffe-eau Casablanca : dépannage & entretien
                </h3>
                <p className="mt-3 text-sm text-slate-600">
                  Symptômes, entretien et prévention.
                </p>
              </a>
              <a
                href="/blog/reparation-fuite-casablanca.html"
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:border-slate-200"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-sky-600">Fuite d’eau</p>
                <h3 className="mt-3 text-lg font-semibold text-slate-900">
                  Réparation fuite d’eau : guide pratique
                </h3>
                <p className="mt-3 text-sm text-slate-600">
                  Étapes d’urgence et conseils.
                </p>
              </a>
            </div>
          </div>
        </section>
      </main>

      <a
        href={waLink}
        aria-label="WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex min-h-12 min-w-12 h-14 w-14 items-center justify-center rounded-full text-white shadow-lg"
        style={{ backgroundColor: "#25d366" }}
        target="_blank"
        rel="noopener"
      >
        <span className="text-2xl">💬</span>
      </a>
    </>
  );
}
