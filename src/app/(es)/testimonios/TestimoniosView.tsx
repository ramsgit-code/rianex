"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { Quote, ArrowRight, ArrowUpRight, Loader2, CheckCircle, Upload, X } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { PageShell } from "@/components/layout/PageShell";
import { Reveal } from "@/components/Reveal";
import { fileToAvatar } from "@/lib/avatar";
import type { TestimonialItem } from "@/components/sections/Testimonials";
import { localizePath } from "@/lib/i18n";
import { RIANEX_PERFILES } from "@/lib/seo";

const SORTLIST = RIANEX_PERFILES.find((u) => u.includes("sortlist.com"))!;

const inputClass =
  "bg-background border border-border px-4 py-2.5 text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-accent transition-colors";

export function TestimoniosView({ items }: { items: TestimonialItem[] }) {
  const { c, lang } = useLang();
  const t = c.testimonials;

  const [form, setForm] = useState({ name: "", company: "", role: "", quote: "" });
  const [image, setImage] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const fileRef = useRef<HTMLInputElement>(null);

  const onFile = async (f: File | undefined) => {
    if (!f) return;
    try {
      setImage(await fileToAvatar(f));
    } catch {
      /* ignore */
    }
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("loading");
    try {
      const res = await fetch("/api/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, imageUrl: image }),
      });
      setState(res.ok ? "ok" : "error");
    } catch {
      setState("error");
    }
  };

  return (
    <PageShell tag={t.tag} title={t.pageTitle} description={t.pageDesc} wide>
      {/* lista */}
      {items.length > 0 ? (
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {items.map((item, i) => (
            <Reveal as="li" key={item.id} delay={i * 0.05}>
              <figure className="card flex h-full flex-col">
                <Quote size={20} className="text-accent-text" />
                <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed text-foreground">
                  “{lang === "en" ? item.quoteEn ?? item.quote : item.quote}”
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-white text-sm font-semibold text-accent-text">
                    {item.imageUrl ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      item.name.charAt(0)
                    )}
                  </span>
                  <span>
                    <span className="block font-display text-sm font-semibold text-foreground">
                      {item.name}
                    </span>
                    <span className="block text-xs text-foreground-muted">
                      {[
                        lang === "en" ? item.roleEn ?? item.role : item.role,
                        item.company,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted">{t.empty}</p>
      )}

      {/* reseñas fuera de la web y casos: la pagina solo tenia dos opiniones */}
      <section className="mt-14 max-w-3xl">
        <h2 className="font-display text-2xl font-extrabold uppercase leading-none text-foreground">
          {t.moreTitle}
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-foreground-muted">{t.moreDesc}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={SORTLIST} target="_blank" rel="noopener" className="btn-secondary">
            {t.moreSortlist}
            <ArrowUpRight size={14} aria-hidden />
          </a>
          <Link href={localizePath("/casos-de-exito", lang)} className="btn-secondary">
            {t.moreCases}
            <ArrowRight size={14} aria-hidden />
          </Link>
        </div>
      </section>

      {/* formulario */}
      <div className="mt-14 max-w-xl">
        <div className="card">
          <h2 className="font-display text-2xl font-extrabold uppercase leading-none text-foreground">
            {t.formTitle}
          </h2>

          {state === "ok" ? (
            <div className="py-8 text-center">
              <CheckCircle size={40} className="mx-auto mb-4 text-accent-text" />
              <p className="text-foreground-muted">{t.success}</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="mt-5 flex flex-col gap-4">
              {/* foto opcional */}
              <div className="flex items-center gap-3">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-background text-muted">
                  {image ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img src={image} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <Upload size={16} />
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  <input
                    ref={fileRef}
                    type="file"
                    aria-label={lang === "en" ? "Your photo (optional)" : "Tu foto (opcional)"}
                    accept="image/*"
                    onChange={(e) => onFile(e.target.files?.[0])}
                    className="text-xs text-muted file:mr-2 file:rounded file:border-0 file:bg-border file:px-2 file:py-1 file:text-foreground"
                  />
                  {image && (
                    <button
                      type="button"
                      onClick={() => {
                        setImage(null);
                        if (fileRef.current) fileRef.current.value = "";
                      }}
                      className="flex w-fit items-center gap-1 text-xs text-muted hover:text-foreground"
                    >
                      <X size={11} /> quitar foto
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-medium text-foreground-muted">
                    {t.nameLabel}
                  </span>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={t.namePh}
                    className={inputClass}
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-medium text-foreground-muted">
                    {t.companyLabel}
                  </span>
                  <input
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder={t.companyPh}
                    className={inputClass}
                  />
                </label>
              </div>
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-medium text-foreground-muted">
                  {t.roleLabel}
                </span>
                <input
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  placeholder={t.rolePh}
                  className={inputClass}
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-medium text-foreground-muted">
                  {t.quoteLabel}
                </span>
                <textarea
                  required
                  rows={4}
                  value={form.quote}
                  onChange={(e) => setForm({ ...form, quote: e.target.value })}
                  placeholder={t.quotePh}
                  className={`${inputClass} resize-none`}
                />
              </label>

              {state === "error" && (
                <p className="text-sm text-red-400">{t.error}</p>
              )}

              <button
                type="submit"
                disabled={state === "loading"}
                className="btn-primary w-fit"
              >
                {state === "loading" ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> {t.sending}
                  </>
                ) : (
                  <>
                    {t.submit} <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </PageShell>
  );
}
