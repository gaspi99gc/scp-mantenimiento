"use client";

import { useState } from "react";

export function Formulario() {
  const [error, setError] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setError("No se pudo entrar. Probá más tarde.");
      }}
    >
      <label htmlFor="usuario">Usuario o email</label>
      <input id="usuario" name="usuario" autoComplete="username" required />
      <label htmlFor="clave">Contraseña</label>
      <input id="clave" name="clave" type="password" autoComplete="current-password" required />
      {error && <p role="alert" className="error">{error}</p>}
      <button type="submit">Entrar</button>
    </form>
  );
}
