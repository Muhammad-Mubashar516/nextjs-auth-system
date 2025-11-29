"use client"; // Ye zaroori hai kyunke hum session check karenge

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-bold text-green-500">
              AuthApp
            </Link>
          </div>

          {/* Links */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link href="/" className="hover:bg-gray-700 px-3 py-2 rounded-md font-medium">
                Home
              </Link>

              {/* Logic: Agar user login hai to ye dikhao */}
              {session ? (
                <>
                  <Link href="/dashboard" className="hover:bg-gray-700 px-3 py-2 rounded-md font-medium">
                    Dashboard
                  </Link>
                  
<Link href="/chat" className="hover:bg-gray-700 px-3 py-2 rounded-md font-medium">
  Chat Room
</Link>
                  <span className="text-gray-400 text-sm px-2">
                    {session.user.name}
                  </span>
                  <button
                    onClick={() => signOut()}
                    className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md font-medium transition"
                  >
                    Logout
                  </button>
                </>
              ) : (
                /* Logic: Agar user login NAHI hai to ye dikhao */
                <>
                  <Link href="/login" className="hover:bg-gray-700 px-3 py-2 rounded-md font-medium">
                    Login
                  </Link>
                  <Link
                    href="/signup"
                    className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-md font-medium transition"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}