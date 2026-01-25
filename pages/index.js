import Link from "next/link";
import { fetchProjects } from "../lib/notion";

export async function getStaticProps() {
  const projects = await fetchProjects();

  return {
    props: {
      projects
    },
    revalidate: 60
  };
}

export default function Home({ projects }) {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <header className="flex flex-col gap-3">
        <h1 className="text-3xl font-bold">Rank & Rent Morocco</h1>
        <p className="text-sm text-slate-600">
          Pages générées depuis Notion (Project Name, Target City, Status).
        </p>
      </header>

      <section className="mt-10 grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <Link
            key={p.id}
            href={`/${p.citySlug}`}
            className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:border-slate-200"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-sky-600">{p.targetCity}</p>
                <h2 className="mt-2 text-xl font-bold text-slate-900">{p.projectName || "Projet"}</h2>
                <p className="mt-2 text-sm text-slate-600">Statut : {p.status || "—"}</p>
              </div>
              {p.imageUrl ? (
                // Prefer OneDrive direct-download image URLs in Notion.
                <img
                  src={p.imageUrl}
                  alt={p.projectName || p.targetCity}
                  className="h-16 w-16 rounded-xl object-cover"
                  loading="lazy"
                />
              ) : null}
            </div>
          </Link>
        ))}
      </section>

      <section className="mt-14">
        <p className="text-xs font-semibold uppercase tracking-wide text-sky-600">Blog</p>
        <h2 className="mt-2 text-2xl font-bold text-slate-900">Articles récents</h2>
        <p className="mt-3 text-sm text-slate-600">Guides pratiques pour le SEO local au Maroc.</p>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <a
            href="/blog/plomberie-maarif.html"
            className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:border-slate-200"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-600">Maârif</p>
            <h3 className="mt-3 text-lg font-semibold text-slate-900">
              Plomberie à Maârif : urgences et solutions rapides
            </h3>
          </a>
          <a
            href="/blog/depannage-anfa.html"
            className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:border-slate-200"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-600">Anfa</p>
            <h3 className="mt-3 text-lg font-semibold text-slate-900">
              Dépannage plomberie Anfa : intervention rapide
            </h3>
          </a>
          <a
            href="/blog/chauffe-eau-casablanca.html"
            className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:border-slate-200"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-600">Chauffe-eau</p>
            <h3 className="mt-3 text-lg font-semibold text-slate-900">
              Chauffe-eau Casablanca : dépannage & entretien
            </h3>
          </a>
          <a
            href="/blog/reparation-fuite-casablanca.html"
            className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:border-slate-200"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-600">Fuite d’eau</p>
            <h3 className="mt-3 text-lg font-semibold text-slate-900">
              Réparation fuite d’eau : guide pratique
            </h3>
          </a>
        </div>
      </section>
    </main>
  );
}
