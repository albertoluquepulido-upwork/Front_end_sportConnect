'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function Page() {
  const [contrasena, setContrasena] = useState('');
  const [confirContrasena, setConfirContrasena] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState(false);
  const [errorEmail, setErrorEmail] = useState(false);
  const [errorContrasena, setErrorContrasena] = useState(false);
  const [respuesta, setRespuesta] = useState(null);

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const regexContra =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#_\-])[A-Za-z\d@$!%*?&#_\-]{8,}$/;
  const url = process.env.NEXT_PUBLIC_API_URL; // asegurate de usar NEXT_PUBLIC_ si es del lado cliente

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    let valido = true;

    // Validar email
    if (!regexEmail.test(data.email as string)) {
      setErrorEmail(true);
      valido = false;
    } else {
      setErrorEmail(false);
    }

    // Validar contraseñas
    if (data.contrasena !== data.confirContrasena) {
      setError(true);
      valido = false;
    } else {
      setError(false);
    }

    if (!regexContra.test(data.contrasena as string)) {
      setErrorContrasena(true);
      valido = false;
    } else {
      setErrorContrasena(false);
    }

    if (!valido) return;

    // Si todo está bien, registrar usuario
    await registerUser(data.email as string, data.contrasena as string);
  };

  const registerUser = async (email: string, password: string) => {
    const body = {
      nombre: 'alberto',
      apellidos: 'luque',
      email: email,
      password: password,
      nombre_usuario: 'albluq22',
    };

    try {
      const res = await fetch(`${url}/api/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      setRespuesta(data);
      console.log('Respuesta:', data);
    } catch (err) {
      console.error('Error en la petición:', err);
    }
  };

  return (
    <div
      id="body_login"
      className="tablet:mx-20 laptop:mx-60 mx-4 flex min-h-screen flex-row items-center justify-around p-4 lg:mt-[-100px]"
    >
      <div className="tablet:flex-row mt-10 flex w-full flex-col items-center justify-between gap-12 px-4">
        <section className="w-full max-w-sm lg:max-w-xl">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <fieldset className="flex flex-col gap-4">
              <legend className="text-3xl font-bold">Register</legend>

              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <input
                type="text"
                id="email"
                name="email"
                onChange={(e) => setEmail(e.target.value)}
                className={`focus:ring-secondary-300 h-10 w-full rounded-md bg-neutral-800 px-3 text-white shadow-sm focus:ring-2 focus:outline-none ${errorEmail ? 'border-2 border-red-500' : 'border-gray-300'}`}
              />
              {errorEmail && (
                <div className="text-sm text-red-500">Correo inválido</div>
              )}

              <label htmlFor="contrasena" className="mt-2 text-sm font-medium">
                Password
              </label>
              <input
                type="password"
                id="contrasena"
                name="contrasena"
                onChange={(e) => setContrasena(e.target.value)}
                className={`focus:ring-secondary-300 h-10 w-full rounded-md bg-neutral-800 px-3 text-white shadow-sm focus:ring-2 focus:outline-none ${error || errorContrasena ? 'border-2 border-red-500' : 'border-gray-300'}`}
              />
              {errorContrasena && (
                <div className="text-sm text-red-500">
                  La contraseña debe tener al menos 8 caracteres, una mayúscula,
                  una minúscula, un número y un símbolo.
                </div>
              )}

              <label
                htmlFor="confirContrasena"
                className="mt-2 text-sm font-medium"
              >
                Confirm password
              </label>
              <input
                type="password"
                id="confirContrasena"
                name="confirContrasena"
                onChange={(e) => setConfirContrasena(e.target.value)}
                className={`focus:ring-secondary-300 h-10 w-full rounded-md bg-neutral-800 px-3 text-white shadow-sm focus:ring-2 focus:outline-none ${error ? 'border-2 border-red-500' : 'border-gray-300'}`}
              />
              {error && (
                <div className="text-sm text-red-500">
                  Las contraseñas no coinciden.
                </div>
              )}
            </fieldset>

            <input
              type="submit"
              value="Register"
              className="bg-secondary-400 mt-4 h-10 w-full rounded-md font-medium text-black transition-all duration-200 hover:bg-yellow-300"
            />

            <div className="mt-4 text-center text-sm">
              <a href="#" className="text-secondary-400 hover:underline">
                Forgot Password
              </a>
            </div>
            <div className="text-center text-sm">
              Already have an account?{' '}
              <Link
                href="/login"
                className="text-secondary-400 hover:underline"
              >
                Log in
              </Link>
            </div>
          </form>
        </section>

        <section className="tablet:block hidden">
          <img
            src="/images/SignUp/signUp_1.webp"
            alt="persona entrenando"
            className="h-[259px] w-[435px] rounded-xl object-cover object-center shadow-md lg:h-[400px] lg:w-[800px] 2xl:h-[500px] 2xl:w-[750px]"
          />
        </section>
      </div>
    </div>
  );
}
