// Forma de un testimonio publicado (tabla Testimonial de Prisma). La usan la
// portada (Voices) y /testimonios. El carrusel que vivía aquí se retiró el
// 16-dic-2026: la portada enseña dos testimonios fijos.
export type TestimonialItem = {
  id: string;
  name: string;
  company: string | null;
  role: string | null;
  quote: string;
  roleEn: string | null;
  quoteEn: string | null;
  imageUrl: string | null;
};
