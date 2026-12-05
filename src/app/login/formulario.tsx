"use client";

import { useRouter } from "next/navigation";

export function Formulario() {
  const router = useRouter();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        router.push("/error");
      }}
    >
      <label htmlFor="usuario">Usuario o email</label>
      <input id="usuario" name="usuario" autoComplete="username" required />
      <label htmlFor="clave">Contraseña</label>
      <input id="clave" name="clave" type="password" autoComplete="current-password" required />
      <button type="submit">Entrar</button>
    </form>
  );
}
