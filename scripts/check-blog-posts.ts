/**
 * Valida los articulos .mdx de src/content/blog/ contra el contrato de
 * src/lib/blog-schema.ts. No escribe nada: el blog se sirve desde los .mdx.
 *
 * Uso: npm run blog:check
 */

import * as fs from "fs";
import * as path from "path";
import { parseBlogFile } from "../src/lib/blog-schema";

const BLOG_DIR = path.join(process.cwd(), "src/content/blog");

async function main() {
  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".mdx"));
  if (files.length === 0) {
    console.log("No hay articulos en src/content/blog/");
    return;
  }

  const articulos: {
    slug: string;
    frontmatter: ReturnType<typeof parseBlogFile>["frontmatter"];
    content: string;
  }[] = [];
  const errores: string[] = [];

  for (const file of files) {
    try {
      const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf-8");
      const { frontmatter, content } = parseBlogFile(raw, file);
      articulos.push({ slug: file.replace(/\.mdx$/, ""), frontmatter, content });
    } catch (err) {
      errores.push(err instanceof Error ? err.message : String(err));
    }
  }

  if (errores.length) {
    console.error(`\n${errores.length} articulo(s) no pasan el contrato:\n`);
    errores.forEach((e) => console.error(e + "\n"));
    process.exit(1);
  }

  const publicables = articulos.filter((a) => !a.frontmatter.draft);
  console.log(
    `${articulos.length} articulo(s) validados. ` +
      `${publicables.length} publicables, ${articulos.length - publicables.length} en borrador.`
  );
}

main().catch((err) => {
  console.error("Error:", err instanceof Error ? err.message : err);
  process.exit(1);
});
