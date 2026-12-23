"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, X } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { PageShell } from "@/components/layout/PageShell";
import { Reveal } from "@/components/Reveal";

type Post = {
  slug: string;
  title: string;
  description: string;
  titleEn: string | null;
  descriptionEn: string | null;
  publishedAt: string | null;
  tags: string[];
  tagsEn?: string[] | null;
  cover?: string | null;
};

/** Sin acentos ni mayúsculas: «automatizacion» encuentra «Automatización». */
function plano(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();
}

export function BlogView({ posts }: { posts: Post[] }) {
  const { c, lang, localize } = useLang();
  const b = c.blog;
  const [query, setQuery] = useState("");

  // Lo que se ve de cada artículo en el idioma activo y el texto donde se
  // busca: título, descripción y etiquetas. El cuerpo no viaja al navegador.
  const fichas = useMemo(
    () =>
      posts.map((post, orden) => {
        const title = lang === "en" ? post.titleEn ?? post.title : post.title;
        const description = lang === "en" ? post.descriptionEn ?? post.description : post.description;
        const tags = (lang === "en" && post.tagsEn) || post.tags;
        return { post, orden, title, description, tags, texto: plano(`${title} ${description} ${tags.join(" ")}`) };
      }),
    [posts, lang]
  );

  // Varias palabras: tienen que estar todas, en cualquier orden.
  const palabras = plano(query).split(/\s+/).filter(Boolean);
  const visibles =
    palabras.length === 0 ? fichas : fichas.filter((f) => palabras.every((palabra) => f.texto.includes(palabra)));

  const total = fichas.length;
  const cuenta =
    palabras.length === 0
      ? `${total} ${total === 1 ? b.searchOne : b.searchMany}`
      : `${visibles.length} ${b.searchOf} ${total} ${b.searchMany}`;

  return (
    <>
      <PageShell tag={b.tag} title={b.title} description={b.description} wide>
        {posts.length === 0 ? (
          <p className="text-sm text-muted">{b.empty}</p>
        ) : (
          <>
            <form role="search" onSubmit={(e) => e.preventDefault()} className="mb-8 sm:mb-10">
              <label htmlFor="blog-buscar" className="sr-only">
                {b.searchLabel}
              </label>
              <div className="relative max-w-2xl">
                <Search size={20} aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  id="blog-buscar"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={b.searchPlaceholder}
                  autoComplete="off"
                  enterKeyHint="search"
                  className="min-h-[3.5rem] w-full border border-foreground/30 bg-transparent pl-12 pr-14 text-base font-medium text-foreground outline-none placeholder:font-normal placeholder:text-muted focus-visible:border-accent focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-accent [&::-webkit-search-cancel-button]:appearance-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label={b.searchClear}
                    className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-foreground-muted transition-colors hover:text-accent"
                  >
                    <X size={18} aria-hidden />
                  </button>
                )}
              </div>
              <p aria-live="polite" className="mt-3 text-sm text-foreground-muted">
                {cuenta}
              </p>
            </form>

            {visibles.length === 0 ? (
              <div className="border border-border p-6 sm:p-8">
                <p className="measure text-lg leading-relaxed text-foreground">{b.searchNone}</p>
                <button type="button" onClick={() => setQuery("")} className="btn-primary mt-6">
                  {b.searchAll}
                </button>
              </div>
            ) : (
              <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {visibles.map(({ post, orden, title, description, tags }) => (
                  <li key={post.slug}>
                    {/* Las dos primeras tarjetas se ven al cargar: sin animacion. El
                        retraso se acota, que con 60 articulos llegaba a 3 segundos.
                        Las dos cosas salen del orden en la lista completa, no del
                        orden tras filtrar: asi una tarjeta no cambia de modo de
                        animacion mientras se escribe en el buscador. */}
                    <Reveal priority={orden < 2} delay={(orden % 4) * 0.05} className="h-full">
                      <Link href={localize(`/blog/${post.slug}`)} className="card group flex h-full flex-col !p-0">
                        {post.cover && (
                          <span className="relative block aspect-video w-full overflow-hidden border-b border-border">
                            <Image
                              src={post.cover}
                              alt=""
                              fill
                              sizes="(max-width: 768px) 100vw, 50vw"
                              loading={orden < 2 ? "eager" : "lazy"}
                              className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                            />
                          </span>
                        )}
                        <span className="flex flex-1 flex-col p-6">
                        <h2 className="h-card text-foreground transition-colors group-hover:text-accent-text">
                          {title}
                        </h2>
                        <p className="mb-4 mt-2 flex-1 text-sm leading-relaxed text-foreground-muted">{description}</p>
                        <p className="text-xs text-muted">
                          {post.publishedAt
                            ? new Date(post.publishedAt).toLocaleDateString(lang === "en" ? "en-GB" : "es-ES", {
                                timeZone: "UTC",
                              })
                            : ""}
                          {tags.length > 0 && ` · ${tags.slice(0, 2).join(", ")}`}
                        </p>
                        </span>
                      </Link>
                    </Reveal>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </PageShell>
    </>
  );
}
