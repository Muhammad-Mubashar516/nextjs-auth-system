"use client";

import { signOut } from "next-auth/react";
import { useSession } from "next-auth/react";

export default function Dashboard() {
  const { data: session } = useSession();

  return (
    <div className="grid place-items-center h-screen">
      <div className="shadow-lg p-8 bg-white rounded-lg border-t-4 border-indigo-500 flex flex-col items-center">
        <h1 className="text-2xl font-bold text-gray-800">User Dashboard</h1>
        
        <div className="my-4 text-center">
          <p className="text-gray-600">Welcome back,</p>
          <p className="text-xl font-bold text-gray-800">{session?.user?.name}</p>
          <p className="text-gray-500">{session?.user?.email}</p>
        </div>

        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="bg-red-500 text-white font-bold px-6 py-2 rounded mt-2 hover:bg-red-600 transition"
        >
          Log Out
        </button>
      </div>
    </div>
  );
}