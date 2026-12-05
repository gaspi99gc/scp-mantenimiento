import { Formulario } from "./formulario";

export const metadata = { title: "Entrar | SCP" };

export default function Login() {
  return (
    <main className="login">
      <span className="marca">SCP</span>
      <p className="sub">Mantenimiento integral</p>
      <h1>Entrá con tu cuenta</h1>
      <Formulario />
    </main>
  );
}
