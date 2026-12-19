"use client";

import { cn } from "@/lib/utils";
import { LogoutLink } from "@kinde-oss/kinde-auth-nextjs/components";
import { LayoutDashboard, LogOut, Package } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/account", label: "Overview", icon: LayoutDashboard },
  { href: "/account/orders", label: "My orders", icon: Package },
];

const itemClass =
  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors";

const AccountNav = ({ logoutRedirect }: { logoutRedirect?: string }) => {
  const pathname = usePathname();

  return (
    <nav aria-label="Account" className="flex gap-1 overflow-x-auto lg:flex-col">
      {LINKS.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              itemClass,
              "shrink-0",
              active
                ? "bg-secondary text-foreground"
                : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground"
            )}
          >
            <Icon className={cn("h-4 w-4", active && "text-primary")} />
            {label}
          </Link>
        );
      })}

      <LogoutLink
        postLogoutRedirectURL={logoutRedirect}
        className={cn(
          itemClass,
          "shrink-0 text-muted-foreground hover:bg-secondary/60 hover:text-foreground lg:mt-4 lg:border-t lg:border-border lg:rounded-none lg:pt-4"
        )}
      >
        <LogOut className="h-4 w-4" />
        Sign out
      </LogoutLink>
    </nav>
  );
};

export default AccountNav;
