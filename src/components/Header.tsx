
import Link from "next/link";
import { NavButton } from "@/components/NavButton";
import { HomeIcon, File, UsersRound, LogOut } from "lucide-react";
import { ModeToggle } from "@/components/ModeToggle";
import { LogoutLink } from "@kinde-oss/kinde-auth-nextjs";
import { buttonVariants } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-20 h-16 w-full border-b bg-background">
      <div className="mx-auto flex h-full w-full items-center justify-between px-6">

        {/* Left Side */}
        <div className="flex items-center gap-4">

          <NavButton
            href="/home"
            label="Home"
            icon={HomeIcon}
          />

          <Link
            href="/home"
            title="Home"
            className="flex items-center"
          >
            <h1 className="hidden text-xl font-bold sm:block">
            Computer Repair Shop
            </h1>
          </Link>

        </div>

        {/* Right Side */}
        <nav className="flex items-center gap-3">

          <ModeToggle />
          <LogoutLink
  className={buttonVariants({ variant: "ghost", size: "icon", className: "rounded-full" })}
  aria-label="LogOut"
  title="LogOut"
>
  <LogOut />
</LogoutLink>

          <NavButton
            href="/tickets"
            label="Tickets"
            icon={File}
          />

          <NavButton
            href="/customers"
            label="Customers"
            icon={UsersRound}
          />

        </nav>

      </div>
    </header>
  );
}
