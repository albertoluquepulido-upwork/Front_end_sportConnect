import React from 'react';
import Link from "next/link";

export default function Page() {
    return (
        <div id="body_login" className="tablet:mx-20 laptop:mx-60 mx-4 flex min-h-screen flex-row items-center justify-around p-4 lg:mt-[-100px]">
            <div className="tablet:flex-row mt-10 flex w-full flex-col items-center justify-between gap-12 px-4">
                <section className="w-full max-w-sm lg:max-w-xl">
                    <form className="flex flex-col gap-4">
                        <fieldset className="flex flex-col gap-4">
                            <legend className="text-3xl font-bold">Log In</legend>

                            <label htmlFor="email" className="text-sm font-medium">Email</label>
                            <input
                                type="text"
                                id="email"
                                name="email"
                                className="w-full h-10 px-3 bg-neutral-800 text-white rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-secondary-300"
                            />

                            <label htmlFor="contrasena" className="text-sm font-medium mt-2">Password</label>
                            <input
                                type="password"
                                id="contrasena"
                                name="contrasena"
                                className="w-full h-10 px-3 bg-neutral-800 text-white rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-secondary-300"
                            />
                        </fieldset>

                        <input
                            type="submit"
                            value="Login"
                            className="w-full h-10 mt-4 bg-secondary-400 text-black font-medium rounded-md hover:bg-yellow-300 transition-all duration-200"
                        />

                        <div className="text-sm text-center mt-4">
                            <a href="#" className="text-secondary-400 hover:underline">Forgot Password</a>
                        </div>
                        <div className="text-sm text-center">
                            You don’t have an Account? <Link href="/sign_up" className="text-secondary-400 hover:underline">Sign Up</Link>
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