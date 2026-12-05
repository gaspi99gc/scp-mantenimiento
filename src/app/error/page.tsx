import Link from "next/link";

export const metadata = { title: "Error | SCP" };

export default function Error() {
  return (
    <main className="login">
      <span className="marca">SCP</span>
      <p className="codigo">Error 503</p>
      <h1>Servicio no disponible</h1>
      <p className="texto">No se pudo iniciar sesión. El servicio no está disponible en este momento.</p>
      <Link href="/login" className="volver">Volver</Link>
    </main>
  );
}
