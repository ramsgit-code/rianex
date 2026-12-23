"use client";

import Link from "next/link";
import Image from "next/image";
import { useLang } from "@/components/LanguageProvider";
import { renderMarkdown } from "@/lib/markdown";
import type { LinkPolicy } from "@/lib/blog-schema";

type Post = {
  title: string;
  content: string;
  publishedAt: string | null;
  /** Solo si el articulo se ha revisado despues de publicarse. */
  updatedAt?: string | null;
  author?: { name: string; photo: string; href: string };
  /** Nombre del cluster, para el bloque de articulos relacionados. */
  clusterLabel?: string;
  related?: { slug: string; title: string; description: string }[];
  /** Politica de los enlaces externos que no traen marca propia. */
  linkPolicy?: LinkPolicy;
  video?: { src: string; poster: string } | null;
  /** Portada del articulo, bajo la cabecera. */
  cover?: string | null;
};

// Las fechas del blog son dias sin hora (medianoche UTC). Sin fijar la zona,
// un visitante al oeste de Greenwich veia el dia anterior y el HTML del
// servidor no coincidia con el del navegador.
function fecha(iso: string, en: boolean) {
  return new Date(iso).toLocaleDateString(en ? "en-GB" : "es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function BlogPostContent({ post }: { post: Post }) {
  // El idioma sale de la URL: /en/blog/<slug> recibe ya la traduccion.
  const { lang, localize } = useLang();
  const en = lang === "en";
  const { title, content } = post;

  return (
    <article className="pb-16 pt-24 sm:pt-28 md:pt-32">
      <div className="mx-auto max-w-[46rem] px-5 py-14 sm:px-6 sm:py-16">
        <nav aria-label={en ? "Breadcrumb" : "Migas de pan"} className="text-sm text-muted">
          <Link href={localize("/")} className="hover:text-foreground">
            {en ? "Home" : "Inicio"}
          </Link>
          <span aria-hidden className="mx-2">/</span>
          <Link href={localize("/blog")} className="hover:text-foreground">
            Blog
          </Link>
        </nav>
        <div className="mb-10 mt-6 border-b border-border pb-8">
          <h1 className="text-balance text-[clamp(2rem,4.4vw,3.25rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-foreground">{title}</h1>
          {/* Firma y fechas a la vista: quién lo escribe y cuándo se revisó. */}
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-foreground-muted">
            {post.author && (
              <Link href={localize(post.author.href)} rel="author" className="inline-flex items-center gap-2 font-medium text-foreground hover:underline">
                <Image
                  src={post.author.photo}
                  alt=""
                  width={28}
                  height={28}
                  // Primera imagen del articulo y encima del pliegue: sin lazy.
                  loading="eager"
                  className="h-7 w-7 rounded-full object-cover"
                />
                {post.author.name}
              </Link>
            )}
            {post.publishedAt && (
              <span>
                {post.author && <span aria-hidden className="mr-3 hidden sm:inline">·</span>}
                <time dateTime={post.publishedAt.slice(0, 10)}>{fecha(post.publishedAt, en)}</time>
              </span>
            )}
            {post.updatedAt && (
              <span>
                <span aria-hidden className="mr-3 hidden sm:inline">·</span>
                {en ? "Updated " : "Actualizado el "}
                <time dateTime={post.updatedAt.slice(0, 10)}>{fecha(post.updatedAt, en)}</time>
              </span>
            )}
          </div>
          {post.cover && (
            <span className="relative mt-8 block aspect-video w-full overflow-hidden rounded-xl border border-border">
              <Image src={post.cover} alt="" fill priority sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
            </span>
          )}
        </div>
        {post.video && (
          <video
            controls
            playsInline
            preload="none"
            poster={post.video.poster}
            className="mb-10 aspect-video w-full border border-border bg-card"
          >
            <source src={post.video.src} type="video/mp4" />
          </video>
        )}
        {/* break-words: una variable o una URL larga no ensancha la página en móvil. */}
        <div className="break-words">{renderMarkdown(content, post.linkPolicy ?? "nofollow")}</div>

        {post.related && post.related.length > 0 && (
          <aside className="mt-16 border-t border-border pt-8">
            <h2 className="h-card text-foreground">
              {en ? "Keep reading" : "Sigue leyendo"}
              {post.clusterLabel && (
                <span className="mt-1 block text-sm font-medium tracking-normal text-muted">
                  {post.clusterLabel}
                </span>
              )}
            </h2>
            <ul className="mt-6 grid gap-6 md:grid-cols-3">
              {post.related.map((r) => (
                <li key={r.slug}>
                  <Link href={localize(`/blog/${r.slug}`)} className="group block">
                    <span className="font-semibold text-foreground group-hover:text-accent">{r.title}</span>
                    <span className="mt-2 block text-sm text-foreground-muted">{r.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        )}
      </div>
    </article>
  );
}
