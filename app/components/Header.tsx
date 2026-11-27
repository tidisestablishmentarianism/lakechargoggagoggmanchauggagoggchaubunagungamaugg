'use client';

import Link from 'next/link';

export default function Header() {
  return (
    <header className="flex flex-row px-24 py-4 justify-between bg-red-500 items-center text-white">
      <div className="flex items-center gap-4">
        <Link href="/" className="font-bold text-lg">
          Мой сайт
        </Link>
        {/* <input */}
        {/* type="text" */}
        {/* name="username" */}
        {/* placeholder="Поиск..." */}
        {/* className="px-2 py-1 rounded text-black text-sm outline-none" */}
        {/* /> */}
      </div>
      <div className="flex flex-row gap-6 items-center">
        <Link href="/login" className="hover:underline">Login</Link>
        <Link href="/register" className="hover:underline">Register</Link>
        <Link href="/user" className="hover:underline">User</Link>
      </div>
    </header>
  );
}
