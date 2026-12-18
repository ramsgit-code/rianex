// Barra de progreso de scroll en la parte superior. Es solo CSS (animacion
// ligada al scroll, en globals.css): antes cargaba la libreria de animaciones
// en todas las paginas. En los navegadores sin `animation-timeline` no se ve.
export function ScrollProgress() {
  return <div aria-hidden className="scroll-progress fixed inset-x-0 top-0 z-[60] h-1 origin-left bg-accent" />;
}
