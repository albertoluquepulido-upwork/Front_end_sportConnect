import React from 'react';
import {span} from "framer-motion/client";
import Link from "next/link";

export default function Home() {
    return (
        <div id="main_landing" className="flex h-full min-h-screen w-full flex-col">
            <header className="flex justify-between">
                <h1>Home</h1>
                <Link href="/post" className="flex justify-center bg-secondary-300 w-20 rounded-lg">
                    <span className="">post</span>
                </Link>
            </header>
        </div>
    );
}