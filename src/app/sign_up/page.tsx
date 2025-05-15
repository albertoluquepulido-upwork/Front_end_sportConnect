'use client';

import React, { useState } from 'react';
import Link from "next/link";

export default function Page() {
    const [contrasena, setContrasena] = useState('');
    const [confirContrasena, setConfirContrasena] = useState('');
    const [email, setEmail] = useState('');
    const [error, setError] = useState(false);
    const [errorEmail, setErrorEmail] = useState(false);
    const [errorContrasena, setErrorContrasena] = useState(false);
    const [respuesta, setRespuesta] = useState(null);

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const regexContra = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#_\-])[A-Za-z\d@$!%*?&#_\-]{8,}$/;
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
            nombre: "alberto",
            apellidos: "luque",
            email: email,
            password: password,
            nombre_usuario: "albluq22",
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
        <div id="body_login" className="tablet:mx-20 laptop:mx-60 mx-4 flex min-h-screen flex-row items-center justify-around p-4 lg:mt-[-100px]">
            <div className="tablet:flex-row mt-10 flex w-full flex-col items-center justify-between gap-12 px-4">
                <section className="w-full max-w-sm lg:max-w-xl">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <fieldset className="flex flex-col gap-4">
                            <legend className="text-3xl font-bold">Register</legend>

                            <label htmlFor="email" className="text-sm font-medium">Email</label>
                            <input
                                type="text"
                                id="email"
                                name="email"
                                onChange={(e) => setEmail(e.target.value)}
                                className={`w-full h-10 px-3 bg-neutral-800 text-white rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-secondary-300 ${errorEmail ? 'border-red-500 border-2' : 'border-gray-300'}`}
                            />
                            {errorEmail && (
                                <div className="text-red-500 text-sm">Correo inválido</div>
                            )}

                            <label htmlFor="contrasena" className="text-sm font-medium mt-2">Password</label>
                            <input
                                type="password"
                                id="contrasena"
                                name="contrasena"
                                onChange={(e) => setContrasena(e.target.value)}
                                className={`w-full h-10 px-3 bg-neutral-800 text-white rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-secondary-300 ${error || errorContrasena ? 'border-red-500 border-2' : 'border-gray-300'}`}
                            />
                            {errorContrasena && (
                                <div className="text-red-500 text-sm">
                                    La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula, un número y un símbolo.
                                </div>
                            )}

                            <label htmlFor="confirContrasena" className="text-sm font-medium mt-2">Confirm password</label>
                            <input
                                type="password"
                                id="confirContrasena"
                                name="confirContrasena"
                                onChange={(e) => setConfirContrasena(e.target.value)}
                                className={`w-full h-10 px-3 bg-neutral-800 text-white rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-secondary-300 ${error ? 'border-red-500 border-2' : 'border-gray-300'}`}
                            />
                            {error && (
                                <div className="text-red-500 text-sm">
                                    Las contraseñas no coinciden.
                                </div>
                            )}
                        </fieldset>

                        <input
                            type="submit"
                            value="Register"
                            className="w-full h-10 mt-4 bg-secondary-400 text-black font-medium rounded-md hover:bg-yellow-300 transition-all duration-200"
                        />

                        <div className="text-sm text-center mt-4">
                            <a href="#" className="text-secondary-400 hover:underline">Forgot Password</a>
                        </div>
                        <div className="text-sm text-center">
                            Already have an account? <Link href="/login" className="text-secondary-400 hover:underline">Log in</Link>
                        </div>
                    </form>
                </section>

                <section className="hidden tablet:block">
                    <img
                        src="/images/logIn_1.jpg"
                        alt="persona entrenando"
                        className="h-[259px] w-[435px] rounded-xl object-cover object-center shadow-md lg:h-[400px] lg:w-[800px] 2xl:h-[500px] 2xl:w-[750px]"
                    />
                </section>
            </div>
        </div>
    );
}
