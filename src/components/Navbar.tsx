"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { ShoppingBag, User, Menu } from "lucide-react";

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <nav className="w-full bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Mobile Menu */}
        <div className="md:hidden">
          <Menu className="w-6 h-6 text-gray-700" />
        </div>

        {/* Logo */}
        <Link href="/" className="text-2xl font-bold tracking-widest uppercase">
          Snitch
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          <Link href="/products" className="text-sm font-medium uppercase hover:text-gray-500">
            Shop All
          </Link>
          <Link href="/products?category=Shirts" className="text-sm font-medium uppercase hover:text-gray-500">
            Shirts
          </Link>
          <Link href="/products?category=Pants" className="text-sm font-medium uppercase hover:text-gray-500">
            Pants
          </Link>
        </div>

        {/* Icons */}
        <div className="flex items-center space-x-6">
          {session ? (
            <div className="relative group flex items-center gap-4">
              <Link href={(session.user as any)?.role === "admin" ? "/admin" : "/profile"}>
                <User className="w-5 h-5 text-gray-700 hover:text-black cursor-pointer" />
              </Link>
              <button onClick={() => signOut()} className="text-sm text-gray-500 hover:text-black">
                Logout
              </button>
            </div>
          ) : (
            <Link href="/login">
              <User className="w-5 h-5 text-gray-700 hover:text-black" />
            </Link>
          )}

          <Link href="/cart" className="relative">
            <ShoppingBag className="w-5 h-5 text-gray-700 hover:text-black" />
          </Link>
        </div>
      </div>
    </nav>
  );
}