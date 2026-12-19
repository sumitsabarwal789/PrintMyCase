import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { redirect } from "next/navigation";
import { ReactNode } from "react";
import AccountNav from "./AccountNav";

const Layout = async ({ children }: { children: ReactNode }) => {
  const { getUser } = getKindeServerSession();
  const user = await getUser();

  if (!user?.id) {
    redirect("/api/auth/login");
  }

  const name =
    [user.given_name, user.family_name].filter(Boolean).join(" ") ||
    user.email ||
    "Your account";
  const initial = name.charAt(0).toUpperCase();

  return (
    <MaxWidthWrapper className="py-12 md:py-16">
      <div className="flex items-center gap-4 border-b border-border pb-8">
        {user.picture ? (
          <img
            src={user.picture}
            alt=""
            className="h-14 w-14 rounded-full object-cover ring-2 ring-border"
          />
        ) : (
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-xl font-semibold text-primary-foreground">
            {initial}
          </span>
        )}
        <div className="min-w-0">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            My account
          </p>
          <p className="truncate text-2xl font-bold tracking-tight text-foreground">
            {name}
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:gap-12">
        <aside className="lg:w-56 lg:shrink-0">
          <AccountNav logoutRedirect={process.env.KINDE_SITE_URL} />
        </aside>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </MaxWidthWrapper>
  );
};

export default Layout;
