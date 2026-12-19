-- El panel de admin se quito el 18-dic-2026 (PR #174). Los testimonios estan
-- fijos en src/lib/resenas.ts y las visitas se miden en GA4, asi que estas dos
-- tablas ya no las usa nada.

DROP TABLE IF EXISTS "Testimonial";
DROP TABLE IF EXISTS "PageView";
