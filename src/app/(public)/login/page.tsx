'use client';
import React from 'react';
import Link from 'next/link';
import { login } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { useSearchParams } from 'next/navigation';

export default function Page() {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const searchParams = useSearchParams();

  const error = searchParams.get('error');
  const callbackUrl = searchParams.get('callbackUrl') || '/home';

  return (
    <div
      id="body_login"
      className="tablet:mx-20 laptop:mx-60 mx-4 flex min-h-screen flex-row items-center justify-around p-4 lg:mt-[-100px]"
    >
      {error ? (
        <div
          role="alert"
          className="fixed bottom-0 mb-2 animate-bounce border-s-4 border-red-700 bg-red-50 p-4"
        >
          <div className="flex items-center gap-2 text-red-700">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="size-5"
            >
              <path
                fillRule="evenodd"
                d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z"
                clipRule="evenodd"
              />
            </svg>

            <strong className="font-medium"> Something went wrong </strong>
          </div>

          <p className="mt-2 text-sm text-red-700">
            An error has occurred. {error}
          </p>
        </div>
      ) : null}
      <div className="tablet:flex-row mt-10 flex w-full flex-col items-center justify-between gap-12 px-4">
        <section className="w-full max-w-sm lg:max-w-xl">
          <form
            className="flex flex-col gap-4"
            onSubmit={(e) => e.preventDefault()}
          >
            <fieldset className="flex flex-col gap-4">
              <legend className="text-3xl font-bold">Log In</legend>

              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <input
                type="text"
                id="email"
                name="email"
                className="focus:ring-secondary-300 h-10 w-full rounded-md bg-neutral-800 px-3 text-white shadow-sm focus:ring-2 focus:outline-none"
                onChange={(e) => setEmail(e.target.value)}
              />

              <label htmlFor="contrasena" className="mt-2 text-sm font-medium">
                Password
              </label>
              <input
                type="password"
                id="contrasena"
                name="contrasena"
                className="focus:ring-secondary-300 h-10 w-full rounded-md bg-neutral-800 px-3 text-white shadow-sm focus:ring-2 focus:outline-none"
                onChange={(e) => setPassword(e.target.value)}
              />
            </fieldset>

            <button
              className="btn btn-neutral btn-dash"
              onClick={async (e) => {
                e.preventDefault();
                const resultado = await login(email, password);

                if (resultado.status === 200) {
                  redirect(callbackUrl);
                }
              }}
            >
              Log In
            </button>

            <div className="mt-4 text-center text-sm">
              <a href="#" className="text-secondary-400 hover:underline">
                Forgot Password
              </a>
            </div>
            <div className="text-center text-sm">
              You don’t have an Account?{' '}
              <Link
                href="/signUp1"
                className="text-secondary-400 hover:underline"
              >
                Sign Up
              </Link>
            </div>
          </form>
        </section>

        <section className="tablet:block hidden">
          <img
            src="/images/LogIn/logIn_1.webp"
            alt="persona entrenando"
            className="h-[259px] w-[435px] rounded-xl object-cover object-center shadow-md lg:h-[400px] lg:w-[800px] 2xl:h-[500px] 2xl:w-[750px]"
          />
        </section>
      </div>
    </div>
  );
}
