"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "../ui/button";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/membership", label: "Membership" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full bg-background shadow border-b border-b-gray">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">

        {/* Desktop links */}
        <ul className="hidden md:flex gap-8">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`transition hover:text-blue-600 ${
                  pathname === href
                    ? "text-blue-600 font-semibold"
                    : "text-gray-700"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Logo */}
        <Link href="/" className="text-xl font-bold">
          TitanStrengthGym
        </Link>

          {/* signup and login  */}
        <div className="hidden md:flex gap-4">
          <Link href="/login" className="text-sm font-medium hover:text-blue-600">
            <Button>Log In</Button>
          </Link>
          <Link href="/signup" className="text-sm font-medium hover:text-blue-600">
            <Button className="bg-blue-600">Sign Up</Button>
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2"
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white shadow-md">
          <ul className="flex flex-col space-y-4 p-4">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={() => setOpen(false)}
                  className={`block ${
                    pathname === href
                      ? "text-blue-600 font-semibold"
                      : "text-gray-700"
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
