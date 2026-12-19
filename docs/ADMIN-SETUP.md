# Despliegue — Configuracion

> El panel de admin (`/admin`, con login de next-auth) se quito el 18-dic-2026:
> no aportaba nada. Los leads se ven en GHL, la analitica en GA4, el blog se
> escribe en `src/content/blog` y las reseñas de clientes estan fijas en
> `src/lib/resenas.ts`. Las variables `NEXTAUTH_*` y `ADMIN_*` y las tablas
> `Testimonial` y `PageView` se borraron el 19-dic-2026. El chat firma sus
> tokens con `CHAT_TOKEN_SECRET`.

## 1. Supabase (PostgreSQL)

Hacen falta **dos** cadenas de conexion, no una:

1. Crea un proyecto en [supabase.com](https://supabase.com).
2. Ve a **Project Settings → Database**.
3. `DATABASE_URL` — **Connection pooler**, modo Transaction, puerto **6543**.
   Anade `?pgbouncer=true` si no viene. Es la que usa la web: aguanta las
   conexiones cortas de las funciones serverless de Vercel.
4. `DIRECT_URL` — conexion **directa**, puerto **5432**. Solo la usa Prisma CLI
   para migrar.

> Por que dos: PgBouncer en modo transaction no soporta los advisory locks que
> usa `prisma migrate deploy`. Contra el pooler las migraciones fallan. Con
> `directUrl` en el schema, Prisma usa la directa para migrar y la del pooler
> en tiempo de ejecucion.

## 2. Migraciones

```bash
cp .env.example .env.local
# Rellena DATABASE_URL y DIRECT_URL

npx prisma migrate deploy
# o en desarrollo:
npx prisma db push
```

## 3. Limite de peticiones

Sin `UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN`, el limitador cae a un
contador **en memoria del proceso**, que en Vercel no limita nada: cada
instancia serverless tiene el suyo y basta con que la funcion escale para
saltarselo. En local da igual; en produccion hay que configurarlo.

La forma corta: en el proyecto de Vercel, **Storage → Upstash (Redis)**. La
integracion inyecta las dos variables sola. Sirve cualquier Redis de Upstash.

Protege `/api/leads`, `/api/leads/partial` y las solicitudes del servidor MCP
(`/mcp`).

## 4. Analitica y Search Console

La etiqueta de GA4 (`G-TN15MVTWRB`) esta fija en `src/components/RootDocument.tsx`. No va por
variable de entorno a proposito: el ID no es secreto, viaja en el HTML de todas
formas, y asi no se puede desplegar sin medicion por haber olvidado una variable.

| Variable | Donde se saca |
|---|---|
| `GOOGLE_SITE_VERIFICATION` | Search Console → Etiqueta HTML → **solo el valor de `content`** |

Es opcional: la propiedad actual esta verificada por fichero (ver abajo).

### Verificacion de Search Console

La propiedad actual esta verificada por el metodo de **fichero HTML**, no por
etiqueta: `public/googlef56cb0ea7569c8d9.html` se sirve en la raiz del sitio y
Google lo comprueba ahi. **No se borra** aunque la propiedad ya aparezca
verificada: si desaparece, Google revoca la verificacion en la siguiente
comprobacion.

Los dos metodos pueden convivir. `GOOGLE_SITE_VERIFICATION` sigue soportada por
si algun dia se anade otra propiedad o se prefiere la etiqueta.

> El fichero verifica solo el **prefijo de URL** (`https://www.rianex.es/`), no
> el dominio entero. Para una propiedad de **dominio** (que cubre `www`,
> `no-www` y cualquier subdominio a la vez) hace falta un registro TXT en el
> DNS, que en este caso se anade en IONOS. Es la opcion recomendable a medio
> plazo.

GA4 va en **Consent Mode v2**: arranca con todo denegado y solo mide si el
visitante acepta el aviso de cookies. Las senales publicitarias quedan
denegadas siempre. Para comprobarlo, mira la peticion a
`google-analytics.com/g/collect`: debe llevar `gcs=G101` y `npa=1`, y no debe
existir antes de aceptar.

En Search Console conviene dar de alta la propiedad como **dominio**
(`rianex.es`, verificada por DNS) para que cubra `www` y `no-www` a la vez, y
enviar `https://www.rianex.es/sitemap.xml`. El sitemap ya declara las dos
versiones de idioma.

## 5. Vercel

Variables obligatorias:

- `DATABASE_URL`
- `DIRECT_URL`

Recomendadas: `UPSTASH_REDIS_REST_*` y las `GHL_*` para sincronizar con Go High
Level.

El **Build Command** se deja en el de por defecto (`npm run build`, que ya hace
`prisma generate && next build`).

> No metas `prisma migrate deploy` en el Build Command: migraria la base de
> produccion en cada build, incluidos los de preview de cada rama. Las
> migraciones se lanzan a mano o desde un paso aparte del despliegue.

## 6. Idiomas

El castellano vive en la raiz (`/servicios`) y el ingles bajo `/en`
(`/en/servicios`), con hreflang reciproco. Al anadir una pagina nueva hay que
crear tambien su version en `src/app/en/`, que reexporta la misma pagina y solo
cambia el metadata. Ver `src/lib/i18n.ts`.

Las paginas legales (`/privacidad`, `/cookies`) estan solo en castellano a
proposito.
