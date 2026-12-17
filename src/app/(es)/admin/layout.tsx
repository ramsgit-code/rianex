// El panel va en el tema claro: la web pública es grafito (variables de
// globals.css) y aquí se restauran los valores claros para todo /admin.
export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-theme="light" className="min-h-screen bg-background text-foreground">
      {children}
    </div>
  );
}
