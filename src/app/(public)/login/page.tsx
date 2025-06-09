'use client';
import React, { Suspense } from 'react';
import Link from 'next/link';
import { login } from '@/lib/auth';
import { redirect } from 'next/navigation';
import ErrorAlert from '@/components/error/ErrorAlert';

export default function Page() {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState<string | null>(null);

  return (
    <div
      id="body_login"
      className="tablet:mx-20 laptop:mx-60 mx-4 flex min-h-screen flex-row items-center justify-around p-4 lg:mt-[-100px]"
    >
      <Suspense>
        <ErrorAlert />
      </Suspense>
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
                onChange={(e) => setPassword(e.target.value)}
                className={`focus:ring-secondary-300 h-10 w-full rounded-md bg-neutral-800 px-3 text-white shadow-sm focus:ring-2 focus:outline-none ${error ? 'border-2 border-red-500' : 'border-gray-300'}`}
              />
              {error && (
                <div className="text-sm text-red-500">
                  Invalid email or password
                </div>
              )}
            </fieldset>

            <button
              className="btn btn-neutral btn-dash"
              onClick={async (e) => {
                e.preventDefault();
                const resultado = await login(email, password);

                //@ts-ignore
                if (resultado.status === 200) {
                  redirect('/home');
                } else {
                  console.log('Errors');
                  setError('Invalid email or password');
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
