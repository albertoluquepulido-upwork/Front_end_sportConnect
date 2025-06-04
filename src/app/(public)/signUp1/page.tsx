'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import useUserStore from '@/stores/useUserStore';
import { useRouter } from 'next/navigation';

export default function Page() {
  const [contrasena, setContrasena] = useState('');
  const [confirContrasena, setConfirContrasena] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState(false);
  const [errorEmail, setErrorEmail] = useState(false);
  const [errorContrasena, setErrorContrasena] = useState(false);

  const router = useRouter();

  const setUserEmail = useUserStore((state) => state.setEmail);
  const setUserContrasena = useUserStore((state) => state.setContrasena);

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const regexContra =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#_\-])[A-Za-z\d@$!%*?&#_\-]{8,}$/;
  const url = process.env.NEXT_PUBLIC_API_URL; // asegurate de usar NEXT_PUBLIC_ si es del lado cliente

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    let valido = true;

    // Validar email
    if (!regexEmail.test(email as string)) {
      setErrorEmail(true);
      valido = false;
    } else {
      setErrorEmail(false);
    }

    // Validar contraseñas
    if (contrasena !== confirContrasena) {
      setError(true);
      valido = false;
    } else {
      setError(false);
    }

    if (!regexContra.test(contrasena as string)) {
      setErrorContrasena(true);
      valido = false;
    } else {
      setErrorContrasena(false);
    }

    if (!valido) {
      console.log('invalido');

      return;
    } else {
      setUserEmail(email);
      setUserContrasena(contrasena);
      router.push('/signUp2');
    }
  };

  return (
    <div
      id="body_login"
      className="tablet:mx-20 laptop:mx-60 mx-4 flex min-h-screen flex-row items-center justify-around p-4 lg:mt-[-100px]"
    >
      <div className="tablet:flex-row flex w-full flex-col items-center justify-between gap-12 px-4">
        <section className="w-full max-w-sm lg:max-w-xl">
          <div className="mb-5">
            <h2 className="sr-only">Steps</h2>

            <div>
              <p className="text-xs font-medium text-gray-500">1/2 - Step</p>

              <div className="mt-4 overflow-hidden rounded-full bg-gray-200">
                <div className="bg-primary-400 h-2 w-1/2 rounded-full"></div>
              </div>
            </div>
          </div>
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
                  The passwords doesn't match.
                </div>
              )}
            </fieldset>

            <input
              type="submit"
              value="Next Step"
              className="btn btn-neutral btn-dash"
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
                Log In
              </Link>
            </div>
          </form>
        </section>

        <section className="tablet:block hidden">
          <img
            src="/images/SignUp/signUp_1.webp"
            alt="persona entrenando"
            className="h-[259px] w-[435px] rounded-xl object-cover object-center shadow-md lg:h-[800px] lg:w-[800px] 2xl:h-[500px] 2xl:w-[750px]"
          />
        </section>
      </div>
    </div>
  );
}
