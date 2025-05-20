import React from 'react';
import {span} from "framer-motion/client";
import Link from "next/link";

export default function Home() {
    return (
        <div id="main_landing" className="flex h-full min-h-screen w-full flex-col">
            <div id="main" className="mx-4 tablet:mx-20 laptop:mx-60 flex w-full flex-row items-center justify-between">
                <header className="w-full flex justify-between">
                    <h1>Home</h1>
                    <Link href="/post" className="flex justify-center bg-secondary-300 w-20 rounded-lg">
                        <span className="">post</span>
                    </Link>
                </header>
            </div>

        </div>
    );
}