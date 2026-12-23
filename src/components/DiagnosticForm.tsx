"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, ArrowLeft, CheckCircle, Loader2 } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { SolicitudAcciones } from "@/components/SolicitudAcciones";
import { getForm } from "@/lib/formContent";
import { HONEYPOT_FIELD } from "@/lib/lead-schema";
import { leerOrigen } from "@/lib/origen";
import { GRACIAS_PATH, guardarSolicitud, leerSolicitud, type Solicitud } from "@/lib/solicitud";
import { registrarWebMcpDiagnostico } from "@/lib/webmcp";

const TOTAL_STEPS = 5;

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-foreground-muted">{label}</span>
        {children}
      </label>
      {error && (
        <p className="text-xs text-red-400" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

const inputClass =
  "field";

const selectClass =
  "field appearance-none";

/**
 * landing: slug del servicio cuando el formulario va dentro de una landing
 * (/l/<servicio>). Viaja con las UTM de la URL como "origen" del lead.
 */
export function DiagnosticForm({ landing }: { landing?: string } = {}) {
  const { lang, localize } = useLang();
  const f = getForm(lang);

  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");
  // Solicitud ya enviada: los datos para rellenar la reserva del calendario
  // de GHL y el token del chat de precualificación (si /api/leads lo devuelve).
  const [solicitud, setSolicitud] = useState<Solicitud | null>(null);

  // Al enviar se sale de esta página hacia la de «solicitud enviada» con el
  // botón aún bloqueado. Si el visitante vuelve atrás y el navegador restaura
  // esta página tal cual la dejó (bfcache), se le enseña la confirmación en
  // vez del formulario bloqueado, para que no lo mande otra vez.
  // WebMCP: una herramienta para agentes del navegador atada a /api/leads.
  useEffect(() => registrarWebMcpDiagnostico(lang, landing), [lang, landing]);

  useEffect(() => {
    const alVolver = (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      const s = leerSolicitud();
      if (s) {
        setSolicitud(s);
        setSubmitted(true);
      }
      setLoading(false);
    };
    window.addEventListener("pageshow", alVolver);
    return () => window.removeEventListener("pageshow", alVolver);
  }, []);

  const schema = useMemo(
    () =>
      z.object({
        nombre: z.string().min(2, f.errors.nombre),
        empresa: z.string().min(2, f.errors.empresa),
        web: z.string().optional(),
        pais: z.string().min(2, f.errors.pais),
        sector: z.string().min(1, f.errors.sector),
        tipo_negocio: z.string().min(1, f.errors.required),
        tamano_equipo: z.string().min(1, f.errors.required),
        volumen_leads: z.string().min(1, f.errors.required),
        crm_actual: z.string().min(1, f.errors.required),
        usa_whatsapp: z.string().min(1, f.errors.required),
        tiempo_propuesta: z.string().min(1, f.errors.required),
        problema_principal: z.string().min(5, f.errors.problema),
        objetivo: z.array(z.string()).min(1, f.errors.objetivo),
        urgencia: z.string().min(1, f.errors.required),
        presupuesto: z.string().min(1, f.errors.required),
        email: z.string().email(f.errors.email),
        telefono: z.string().min(7, f.errors.telefono),
        consent: z.literal(true, {
          errorMap: () => ({ message: f.errors.consent }),
        }),
        como_conociste: z.string().min(1, f.errors.required),
        notas: z.string().optional(),
        [HONEYPOT_FIELD]: z.string().optional(),
      }),
    [f]
  );

  type FormData = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
    trigger,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { objetivo: [] },
  });

  // Email escrito en el hero o el cierre de la home (EmailCta → ?email=), o
  // el enlace del recordatorio del CRM, que lo manda sin codificar: un «+»
  // del correo llega como espacio y se devuelve a «+».
  useEffect(() => {
    const prefill = new URLSearchParams(window.location.search).get("email")?.trim().replace(/ /g, "+");
    if (prefill && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(prefill)) {
      setValue("email", prefill.trim().toLowerCase());
    }
  }, [setValue]);

  const objetivoValue = watch("objetivo") || [];

  const toggleObjetivo = (val: string) => {
    if (objetivoValue.includes(val)) {
      setValue("objetivo", objetivoValue.filter((v) => v !== val), { shouldValidate: true });
    } else if (objetivoValue.length < 2) {
      setValue("objetivo", [...objetivoValue, val], { shouldValidate: true });
    }
  };

  const stepFields: Record<number, (keyof FormData)[]> = {
    1: ["nombre", "email", "telefono", "consent"],
    2: ["empresa", "pais", "sector"],
    3: ["tipo_negocio", "tamano_equipo", "volumen_leads"],
    4: ["crm_actual", "usa_whatsapp", "tiempo_propuesta", "problema_principal"],
    5: ["objetivo", "urgencia", "presupuesto", "como_conociste"],
  };

  // Captura parcial: en cuanto el lead da contacto (paso 1) lo mandamos a GHL
  // con etiqueta "lead-incompleto" para arrancar el nurturing aunque abandone.
  const partialSent = useRef(false);
  const sendPartial = () => {
    if (partialSent.current) return;
    partialSent.current = true;
    const nombre = watch("nombre");
    const email = watch("email");
    const telefono = watch("telefono");
    if (!email || !telefono) return;
    // no bloqueante: si falla, el usuario sigue igual
    fetch("/api/leads/partial", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, email: email.trim().toLowerCase(), telefono, origen: leerOrigen(landing) }),
      keepalive: true,
    }).catch(() => {
      partialSent.current = false;
    });
  };

  const nextStep = async () => {
    const valid = await trigger(stepFields[step]);
    if (valid) {
      if (step === 1) sendPartial();
      setStep((s) => Math.min(s + 1, TOTAL_STEPS));
    }
  };

  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const onSubmit = async (data: FormData) => {
    // normalizamos email y web siempre en minúsculas
    data.email = data.email.trim().toLowerCase();
    if (data.web) data.web = data.web.trim().toLowerCase();
    setLoading(true);
    setSubmitError("");
    let saliendo = false;
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, origen: leerOrigen(landing) }),
      });
      if (!res.ok) {
        // El servidor responde en inglés y para nosotros ("Database
        // unavailable"); al visitante se le enseña siempre el texto del idioma.
        setSubmitError(f.errors.sendFail);
        return;
      }
      const result = await res.json().catch(() => ({}));
      const [bFirst, ...bRest] = data.nombre.trim().split(" ");
      const enviada: Solicitud = {
        firstName: bFirst,
        lastName: bRest.join(" "),
        email: data.email,
        phone: data.telefono,
        ...(typeof result.chatToken === "string" ? { chatToken: result.chatToken } : {}),
        sector: data.sector,
        ...(landing ? { landing } : {}),
      };
      // Lo normal: a la página de «solicitud enviada», que es la que cuenta la
      // conversión (generate_lead en GA4 y la visita que mide Google Ads). Con
      // carga completa y no con el router, para que sea una visita de página
      // de verdad. El botón se queda bloqueado mientras se sale.
      if (guardarSolicitud(enviada)) {
        saliendo = true;
        window.location.assign(localize(GRACIAS_PATH));
        return;
      }
      // Si el navegador no deja guardar los datos (almacenamiento bloqueado),
      // la confirmación se enseña aquí mismo, como antes del 18-dic-2026.
      window.gtag?.("event", "generate_lead", { sector: data.sector, idioma: lang, ...(landing ? { landing } : {}) });
      setSolicitud(enviada);
      setSubmitted(true);
    } catch {
      setSubmitError(f.errors.connFail);
    } finally {
      if (!saliendo) setLoading(false);
    }
  };

  const Select = ({
    name,
    options,
  }: {
    name: keyof FormData;
    options: readonly (readonly [string, string])[];
  }) => (
    <select {...register(name)} className={selectClass}>
      <option value="">{f.select}</option>
      {options.map(([v, l]) => (
        <option key={v} value={v}>
          {l}
        </option>
      ))}
    </select>
  );

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="py-12 text-center"
      >
        <CheckCircle size={48} className="mx-auto mb-6 text-accent-text" />
        <h2 className="mb-3 text-2xl font-bold text-foreground">{f.success.title}</h2>
        <p className="mx-auto mb-8 max-w-md text-foreground-muted">{f.success.body}</p>
        <SolicitudAcciones solicitud={solicitud} lang={lang} centrado />
      </motion.div>
    );
  }

  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-8">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm text-foreground-muted">
            {f.progress(step, TOTAL_STEPS, f.stepTitles[step - 1])}
          </span>
          <span className="text-xs text-muted">
            {Math.round((step / TOTAL_STEPS) * 100)}%
          </span>
        </div>
        <div className="h-1 bg-border">
          <motion.div
            className="h-1 bg-accent"
            animate={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        {...({
          tooldescription:
            lang === "es"
              ? "Formulario de diagnóstico para pedir la consultoría gratuita de 30 minutos de Rianex. Para agentes: usa la herramienta solicitar_consultoria_rianex en vez de rellenar los campos."
              : "Diagnostic form to request Rianex's free 30-minute consultancy. Agents: use the solicitar_consultoria_rianex tool instead of filling the fields.",
        } as Record<string, string>)}
      >
        {/*
          Campo trampa contra bots. Va fuera de la pantalla en lugar de con
          display:none porque muchos bots ignoran los campos ocultos, y con
          aria-hidden y tabIndex -1 no existe para lectores de pantalla ni para
          quien navega con el teclado.
        */}
        <div aria-hidden="true" className="absolute left-[-9999px] top-0 h-0 w-0 overflow-hidden">
          <label htmlFor={HONEYPOT_FIELD}>No rellenar</label>
          <input
            id={HONEYPOT_FIELD}
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register(HONEYPOT_FIELD)}
          />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col gap-5"
          >
            {step === 1 && (
              <>
                <p className="-mt-1 text-sm text-muted">{f.contactHint}</p>
                <Field label={f.labels.nombre} error={errors.nombre?.message}>
                  <input {...register("nombre")} placeholder={f.ph.nombre} className={inputClass} />
                </Field>
                <Field label={f.labels.email} error={errors.email?.message}>
                  <input
                    {...register("email")}
                    type="email"
                    inputMode="email"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    autoComplete="email"
                    placeholder={f.ph.email}
                    className={inputClass}
                  />
                </Field>
                <Field label={f.labels.telefono} error={errors.telefono?.message}>
                  <input {...register("telefono")} placeholder={f.ph.telefono} className={inputClass} />
                </Field>
                <div className="flex flex-col gap-1.5">
                  <label className="flex items-start gap-2.5 text-sm text-foreground-muted">
                    <input
                      type="checkbox"
                      {...register("consent")}
                      className="mt-0.5 h-4 w-4 shrink-0 accent-accent"
                    />
                    <span>
                      {f.consentPre}
                      <Link href={lang === "en" ? "/en/privacidad" : "/privacidad"} target="_blank" className="text-accent-text underline underline-offset-2">
                        {f.consentLink}
                      </Link>
                      {f.consentPost}
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="text-xs text-red-400">{errors.consent.message}</p>
                  )}
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <Field label={f.labels.empresa} error={errors.empresa?.message}>
                  <input {...register("empresa")} placeholder={f.ph.empresa} className={inputClass} />
                </Field>
                <Field label={f.labels.web}>
                  <input
                    {...register("web")}
                    inputMode="url"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    placeholder={f.ph.web}
                    className={inputClass}
                  />
                </Field>
                <Field label={f.labels.pais} error={errors.pais?.message}>
                  <input {...register("pais")} placeholder={f.ph.pais} className={inputClass} />
                </Field>
                <Field label={f.labels.sector} error={errors.sector?.message}>
                  <Select name="sector" options={f.opts.sector} />
                </Field>
              </>
            )}

            {step === 3 && (
              <>
                <Field label={f.labels.tipoNegocio} error={errors.tipo_negocio?.message}>
                  <Select name="tipo_negocio" options={f.opts.tipoNegocio} />
                </Field>
                <Field label={f.labels.tamanoEquipo} error={errors.tamano_equipo?.message}>
                  <Select name="tamano_equipo" options={f.opts.tamanoEquipo} />
                </Field>
                <Field label={f.labels.volumenLeads} error={errors.volumen_leads?.message}>
                  <Select name="volumen_leads" options={f.opts.volumenLeads} />
                </Field>
              </>
            )}

            {step === 4 && (
              <>
                <Field label={f.labels.crmActual} error={errors.crm_actual?.message}>
                  <Select name="crm_actual" options={f.opts.crmActual} />
                </Field>
                <Field label={f.labels.usaWhatsapp} error={errors.usa_whatsapp?.message}>
                  <Select name="usa_whatsapp" options={f.opts.usaWhatsapp} />
                </Field>
                <Field label={f.labels.tiempoPropuesta} error={errors.tiempo_propuesta?.message}>
                  <Select name="tiempo_propuesta" options={f.opts.tiempoPropuesta} />
                </Field>
                <Field label={f.labels.problema} error={errors.problema_principal?.message}>
                  <textarea
                    {...register("problema_principal")}
                    placeholder={f.ph.problema}
                    rows={3}
                    className={`${inputClass} resize-none`}
                  />
                </Field>
              </>
            )}

            {step === 5 && (
              <>
                <Field label={f.labels.objetivo} error={errors.objetivo?.message}>
                  <div className="grid grid-cols-1 gap-2">
                    {f.opts.objetivo.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => toggleObjetivo(opt)}
                        className={`border px-4 py-2.5 text-left text-sm transition-colors ${
                          objetivoValue.includes(opt)
                            ? "border-accent bg-accent font-semibold text-ink"
                            : "border-foreground/40 text-foreground-muted hover:border-foreground"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </Field>
                <Field label={f.labels.urgencia} error={errors.urgencia?.message}>
                  <Select name="urgencia" options={f.opts.urgencia} />
                </Field>
                <Field label={f.labels.presupuesto} error={errors.presupuesto?.message}>
                  <Select name="presupuesto" options={f.opts.presupuesto} />
                </Field>
                <Field label={f.labels.comoConociste} error={errors.como_conociste?.message}>
                  <Select name="como_conociste" options={f.opts.comoConociste} />
                </Field>
                <Field label={f.labels.notas}>
                  <textarea
                    {...register("notas")}
                    placeholder={f.ph.notas}
                    rows={3}
                    className={`${inputClass} resize-none`}
                  />
                </Field>
              </>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-between">
          {step > 1 ? (
            <button type="button" onClick={prevStep} className="btn-secondary">
              <ArrowLeft size={16} /> {f.prev}
            </button>
          ) : (
            <div />
          )}

          {step < TOTAL_STEPS ? (
            <button type="button" onClick={nextStep} className="btn-primary">
              {f.next} <ArrowRight size={16} />
            </button>
          ) : (
            <div className="flex flex-col items-end gap-2">
              {submitError && <p className="text-sm text-red-400">{submitError}</p>}
              <button type="submit" disabled={loading} className="btn-primary">
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> {f.sending}
                  </>
                ) : (
                  <>
                    {f.submit} <ArrowRight size={16} />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
