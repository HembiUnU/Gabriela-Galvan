/**
 * Shell de la aplicación.
 * Fase 2 monta aquí Header / secciones de Home / Footer.
 */
export default function App() {
  return (
    <main className="section bg-brand-gradient min-h-dvh grid place-items-center">
      <div className="shell text-center">
        <p className="eyebrow-on-dark">Asesoría inmobiliaria</p>
        <h1 className="mt-4 text-hero text-white">
          Gabriela <span className="text-gold-gradient">Galván</span>
        </h1>
        <p className="mx-auto mt-6 max-w-content text-lead text-navy-200">
          Sistema de diseño listo. Las secciones de la landing se montan en la fase 2.
        </p>
      </div>
    </main>
  );
}
