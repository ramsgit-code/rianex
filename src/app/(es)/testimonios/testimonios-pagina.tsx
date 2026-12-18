import { TestimoniosView } from "./TestimoniosView";
import { ListingJsonLd } from "@/components/ListingJsonLd";
import type { Lang } from "@/lib/i18n";

export function Testimonios({ lang }: { lang: Lang }) {
  return (
    <>
      <ListingJsonLd path="/testimonios" lang={lang} />
      <TestimoniosView />
    </>
  );
}
