'use client'

import { SignIn } from "@/features/auth"
import { SignUp } from "@/features/auth"
import { Button, cn, ThemeToggle, useBurgerToggle, XMark } from "@/shared"
import { ProfileDropdown } from "@/widgets/profile-dropdown"
import Link from "next/link"
import { useEffect } from "react"

const links = [
  { href: "/", label: "Home" },
  { href: "/community", label: "Community" },
  { href: "/profile", label: "Profile" },
  { href: "/auth/sign-in", label: "Sign-in" },
  { href: "/auth/sign-up", label: "Sign-up" },
]

export const AuthBurgerMenu = () => {
  const open = useBurgerToggle((s) => s.open)
  const onClose = useBurgerToggle((s) => s.close)

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div
      className={cn(
        "flex flex-col",
        "fixed inset-x-0 bottom-0 top-0 z-40 bg-background md:hidden",
        "transition-all duration-300",
        open
          ? "visible opacity-100"
          : "invisible opacity-0"
      )}
    >
      <div
        className="flex flex-row justify-end items-center h-fit w-full px-2 py-2"
      >
        <div
          className="flex flex-row justify-center items-center gap-1"
        >
          <ProfileDropdown />
          <Button
            variant={"ghost"}
            onClick={onClose}
          >
            <XMark />
          </Button>
        </div>
      </div>
      <nav className="flex h-fit flex-col items-center justify-center">
        {links.map((l) => (
          <Button
            key={l.href}
            variant="ghost"
            size="lg"
            className="text-2xl uppercase py-10 rounded-none w-full"
          >
            <Link href={l.href} onClick={onClose}>
              {l.label}
            </Link>
          </Button>
        ))}
      </nav>
    </div>
  );
};
