'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import useUserStore from '@/stores/useUserStore';
import { registerUser } from '@/lib/auth';
import { useRouter } from 'next/navigation';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

export default function Page() {
  const [userName, setUserName] = useState('');
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');

  const [error, setError] = useState(false);
  const [errorEmail, setErrorEmail] = useState(false);
  const [errorContrasena, setErrorContrasena] = useState(false);

  const router = useRouter();

  const email = useUserStore((state) => state.email);
  const contrasena = useUserStore((state) => state.contrasena);

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const valido = true;

    // Verificar email
    if (name || surname || userName) {
      if (email || contrasena) {
        console.log('Se han pasado todos los campos');
        await registerUser(
          email as string,
          contrasena,
          name,
          surname,
          userName
        );

        router.push('/login');
      } else {
        console.log('The email or password is empty');
      }
    } else {
      console.log('The are empty fields');
    }
    if (!valido) return;

    // Si todo está bien, registrar usuario
  };

  return (
    <div
      id="body_login"
      className="tablet:mx-20 laptop:mx-60 laptop:mb-62 tablet:mb-62 mx-4 mb-90 flex min-h-screen flex-row items-center justify-around rounded-b-xl p-4 lg:mt-[-100px]"
    >
      <div className="tablet:flex-row mt-10 flex w-full flex-col items-center justify-between gap-12 px-4">
        <section className="w-full max-w-sm lg:max-w-xl">
          <section className="mb-4 w-full">
            <h2 className="sr-only">Steps</h2>

            <div>
              <p className="text-foreground text-xs font-medium">2/2 - Step</p>

              <div className="mt-4 overflow-hidden rounded-full bg-gray-200">
                <div className="bg-primary/70 h-2 w-2/2 rounded-full"></div>
              </div>
            </div>
          </section>
          <form
            onSubmit={handleSubmit}
            className="text-foreground flex flex-col gap-4"
          >
            <fieldset className="flex flex-col gap-4">
              <legend className="mb-4 text-3xl font-bold">Register</legend>

              <Label htmlFor="name" className="text-sm font-medium">
                Name
              </Label>
              <Input
                type="text"
                id="name"
                name="name"
                onChange={(e) => setName(e.target.value)}
                className={` ${errorEmail ? 'border-2 border-red-500' : 'border-gray-300'}`}
              />

              <Label htmlFor="surname" className="mt-2 text-sm font-medium">
                Surname
              </Label>
              <Input
                type="text"
                id="surname"
                name="surname"
                onChange={(e) => setSurname(e.target.value)}
                className={` ${error || errorContrasena ? 'border-2 border-red-500' : 'border-gray-300'}`}
              />

              <Label htmlFor="username" className="mt-2 text-sm font-medium">
                Username
              </Label>
              <Input
                type="text"
                id="username"
                name="username"
                onChange={(e) => setUserName(e.target.value)}
                className={`${error ? 'border-2 border-red-500' : 'border-gray-300'}`}
              />
            </fieldset>

            <Input
              type="submit"
              value="Register"
              className="bg-primary text-primary-foreground"
            />

            <div className="mt-4 text-center text-sm">
              <a href="#" className="text-primary hover:underline">
                Forgot Password
              </a>
            </div>
            <div className="text-center text-sm">
              Already have an account?{' '}
              <Link href="/login" className="text-primary hover:underline">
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
